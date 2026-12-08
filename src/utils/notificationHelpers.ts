import { MatchFixture } from '../types';

export interface MatchReminder {
  matchId: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  matchDate: string;
  matchTime: string;
  recommendedSelection: string;
  confidenceScore: number;
  odds: number;
  alertMinutesBefore: number; // default 30
  alertTimestamp: number; // epoch ms for alert
  kickoffTimestamp: number; // epoch ms for kickoff
  createdAt: string;
  notified?: boolean;
}

const REMINDERS_STORAGE_KEY = 'tacticslip_match_reminders';

/**
 * Get all active reminders from localStorage
 */
export function getSavedReminders(): MatchReminder[] {
  try {
    const raw = localStorage.getItem(REMINDERS_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse saved match reminders', err);
    return [];
  }
}

/**
 * Check if a match has an active reminder set
 */
export function isMatchReminderSet(matchId: string): boolean {
  const reminders = getSavedReminders();
  return reminders.some(r => r.matchId === matchId);
}

/**
 * Calculate kickoff and alert timestamps
 */
export function calculateMatchTimestamps(
  matchDate: string,
  matchTime: string,
  alertMinutesBefore: number = 30
): { kickoffTimestamp: number; alertTimestamp: number } {
  // Parse date and time (e.g. "2026-08-18", "20:00")
  let kickoffDate = new Date(`${matchDate}T${matchTime}:00`);
  if (isNaN(kickoffDate.getTime())) {
    // Fallback if matchDate is today or simple format
    const today = new Date();
    const [hours, minutes] = matchTime.split(':').map(Number);
    kickoffDate = new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours || 20, minutes || 0);
  }

  const kickoffTimestamp = kickoffDate.getTime();
  const alertTimestamp = kickoffTimestamp - alertMinutesBefore * 60 * 1000;

  return { kickoffTimestamp, alertTimestamp };
}

/**
 * Format alert time for user readability (e.g., "19:30 (30m before kickoff)")
 */
export function formatAlertSchedule(
  matchTime: string,
  alertMinutesBefore: number = 30
): { alertTime: string; summaryText: string } {
  try {
    const [hours, minutes] = matchTime.split(':').map(Number);
    const totalMinutes = (hours * 60 + minutes) - alertMinutesBefore;
    const normalizedMinutes = (totalMinutes + 24 * 60) % (24 * 60);
    const alertH = Math.floor(normalizedMinutes / 60).toString().padStart(2, '0');
    const alertM = (normalizedMinutes % 60).toString().padStart(2, '0');
    const alertTime = `${alertH}:${alertM}`;
    return {
      alertTime,
      summaryText: `Alert scheduled for ${alertTime} (${alertMinutesBefore}m before ${matchTime} kickoff)`,
    };
  } catch {
    return {
      alertTime: matchTime,
      summaryText: `Alert scheduled ${alertMinutesBefore}m before kick-off`,
    };
  }
}

/**
 * Save a new match reminder
 */
export function saveMatchReminder(match: MatchFixture, alertMinutesBefore: number = 30): MatchReminder {
  const reminders = getSavedReminders();
  const { kickoffTimestamp, alertTimestamp } = calculateMatchTimestamps(
    match.matchDate,
    match.matchTime,
    alertMinutesBefore
  );

  const newReminder: MatchReminder = {
    matchId: match.id,
    homeTeam: match.homeTeam.name,
    awayTeam: match.awayTeam.name,
    league: match.league,
    matchDate: match.matchDate,
    matchTime: match.matchTime,
    recommendedSelection: match.tacticalAnalysis.recommendedSelection,
    confidenceScore: match.tacticalAnalysis.confidenceScore,
    odds: match.tacticalAnalysis.odds,
    alertMinutesBefore,
    alertTimestamp,
    kickoffTimestamp,
    createdAt: new Date().toISOString(),
    notified: false,
  };

  const filtered = reminders.filter(r => r.matchId !== match.id);
  const updated = [...filtered, newReminder];

  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save reminder', err);
  }

  return newReminder;
}

/**
 * Remove a match reminder
 */
export function removeMatchReminder(matchId: string): void {
  const reminders = getSavedReminders();
  const updated = reminders.filter(r => r.matchId !== matchId);
  try {
    localStorage.setItem(REMINDERS_STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to remove reminder', err);
  }
}

/**
 * Request standard browser notification permission
 */
export async function requestBrowserNotificationPermission(): Promise<'granted' | 'denied' | 'default' | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return 'unsupported';
  }

  if (Notification.permission === 'granted') {
    return 'granted';
  }

  try {
    const permission = await Notification.requestPermission();
    return permission;
  } catch (err) {
    console.warn('Browser notification permission request failed or not supported in this frame', err);
    return 'default';
  }
}

/**
 * Trigger local browser notification and in-app sound/notification if permitted
 */
export function triggerMatchNotification(reminder: MatchReminder, isTest: boolean = false): void {
  const title = isTest
    ? `🔔 [Test Notification] Kick-Off Alert: ${reminder.homeTeam} vs ${reminder.awayTeam}`
    : `⚽ Kick-Off Alert (30m): ${reminder.homeTeam} vs ${reminder.awayTeam}`;

  const body = `🏆 ${reminder.league} • Starts at ${reminder.matchTime}\n🎯 Tactical Pick: ${reminder.recommendedSelection} (@${reminder.odds.toFixed(2)}x) [🔥 ${reminder.confidenceScore}% Conf]`;

  if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
    try {
      new Notification(title, {
        body,
        icon: '/favicon.ico',
        tag: `match-alert-${reminder.matchId}`,
      });
    } catch (err) {
      console.warn('Native notification instantiation failed in frame', err);
    }
  }
}
