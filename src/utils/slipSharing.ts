import { BetSelection, BetSlip } from '../types';
import { normalizeDateToCurrentYear } from '../data/fixturesData';

export interface SharedSlipData {
  v: number; // version
  id?: string;
  name?: string;
  stake?: number;
  currency?: string;
  items: Array<{
    mId: string; // matchId
    h: string;   // homeTeam
    a: string;   // awayTeam
    l: string;   // league
    d: string;   // matchDate
    t: string;   // matchTime
    m: string;   // marketType
    s: string;   // selection
    o: number;   // odds
    c: number;   // confidence
    r: string;   // ruleTag
    re?: string; // reasoning
  }>;
}

/**
 * Encodes an array of bet selections into a compact, URL-safe base64 string
 */
export function encodeSlipToDeepLink(
  selections: BetSelection[],
  stake: number = 10,
  currency: string = '$',
  slipTitle?: string
): string {
  try {
    const payload: SharedSlipData = {
      v: 1,
      name: slipTitle || `${selections.length}-Fold Accumulator`,
      stake,
      currency,
      items: selections.map(s => ({
        mId: s.matchId,
        h: s.homeTeam,
        a: s.awayTeam,
        l: s.league,
        d: s.matchDate,
        t: s.matchTime,
        m: s.marketType,
        s: s.selection,
        o: Number(s.odds.toFixed(2)),
        c: s.confidence,
        r: s.ruleTag,
        re: s.reasoning ? s.reasoning.substring(0, 100) : ''
      }))
    };

    const jsonStr = JSON.stringify(payload);
    // Use URL-safe base64
    const base64 = btoa(unescape(encodeURIComponent(jsonStr)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?slip=${base64}`;
  } catch (err) {
    console.error('Failed to encode slip to deep link:', err);
    return window.location.href;
  }
}

/**
 * Decodes a URL-safe base64 string from query param into BetSelection[] and metadata
 */
export function decodeSlipFromDeepLink(encoded: string): {
  selections: BetSelection[];
  stake: number;
  currency: string;
  title: string;
} | null {
  try {
    // Restore base64 standard padding and chars
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    while (base64.length % 4) {
      base64 += '=';
    }

    const jsonStr = decodeURIComponent(escape(atob(base64)));
    const payload = JSON.parse(jsonStr) as SharedSlipData;

    if (!payload || !Array.isArray(payload.items) || payload.items.length === 0) {
      return null;
    }

    const selections: BetSelection[] = payload.items.map((item, idx) => {
      let normalizedDateStr = 'Upcoming';
      if (item.d && item.d !== 'Upcoming') {
        const dObj = normalizeDateToCurrentYear(item.d);
        normalizedDateStr = `${dObj.getFullYear()}-${String(dObj.getMonth() + 1).padStart(2, '0')}-${String(dObj.getDate()).padStart(2, '0')}`;
      }
      return {
        id: `shared-sel-${Date.now()}-${idx}-${Math.random().toString(36).substr(2, 4)}`,
        matchId: item.mId || `match-${idx}`,
        homeTeam: item.h,
        awayTeam: item.a,
        league: item.l || 'League',
        matchDate: normalizedDateStr,
        matchTime: item.t || '19:00',
        marketType: item.m || 'Tactical Market',
        selection: item.s,
        odds: Number(item.o) || 1.5,
        probability: 70,
        confidence: Number(item.c) || 75,
        ruleType: 'CUSTOM_AI_TACTICAL',
        ruleTag: item.r || 'Tactical Pick',
        reasoning: item.re || 'Shared via friend accumulator link'
      };
    });

    return {
      selections,
      stake: payload.stake || 10,
      currency: payload.currency || '$',
      title: payload.name || `${selections.length}-Fold Accumulator`
    };
  } catch (err) {
    console.error('Failed to decode slip from deep link:', err);
    return null;
  }
}

/**
 * Generates a formatted text message for quick sharing via WhatsApp, SMS, or Telegram
 */
export function generateShareSlipText(
  selections: BetSelection[],
  stake: number = 10,
  currency: string = '$',
  includeDeepLink: boolean = true
): string {
  if (selections.length === 0) return '';

  let totalOdds = 1;
  let totalConf = 0;
  selections.forEach(s => {
    totalOdds *= s.odds;
    totalConf += s.confidence;
  });

  const roundedOdds = Number(totalOdds.toFixed(2));
  const potentialPayout = Number((stake * roundedOdds).toFixed(2));
  const avgConf = Math.round(totalConf / selections.length);
  const deepLink = includeDeepLink ? encodeSlipToDeepLink(selections, stake, currency) : '';

  const selectionLines = selections.map((s, idx) => {
    return `${idx + 1}️⃣ ${s.homeTeam} vs ${s.awayTeam}
   👉 ${s.selection} (@${s.odds.toFixed(2)})
   🛡️ [${s.ruleTag}] • ${s.matchDate} ${s.matchTime}`;
  }).join('\n\n');

  let text = `⚽ TACTICAL SOCCER SLIP (${selections.length} Legs)
🔥 Combined Multiplier: ${roundedOdds}x
💰 Est. Return: ${currency}${potentialPayout.toLocaleString()} (${currency}${stake} stake)
🎯 Avg AI Confidence: ${avgConf}%

━━━━━━━━━━━━━━━━━━━━
${selectionLines}
━━━━━━━━━━━━━━━━━━━━`;

  if (includeDeepLink) {
    text += `\n\n📲 Tap to load this slip directly into your app:\n${deepLink}`;
  }

  return text;
}

/**
 * Open native share or social share URLs
 */
export async function triggerSocialShare(
  platform: 'native' | 'whatsapp' | 'telegram' | 'twitter' | 'sms' | 'email',
  shareText: string,
  deepLink: string,
  slipTitle: string = 'Tactical Soccer Accumulator'
): Promise<boolean> {
  if (platform === 'native') {
    if (navigator.share) {
      try {
        await navigator.share({
          title: slipTitle,
          text: shareText,
          url: deepLink
        });
        return true;
      } catch (err) {
        // User cancelled or aborted
        return false;
      }
    }
  }

  const encodedText = encodeURIComponent(shareText);
  const encodedUrl = encodeURIComponent(deepLink);

  let url = '';
  switch (platform) {
    case 'whatsapp':
      url = `https://api.whatsapp.com/send?text=${encodedText}`;
      break;
    case 'telegram':
      url = `https://t.me/share/url?url=${encodedUrl}&text=${encodeURIComponent(`⚽ Check out my ${slipTitle}!`)}`;
      break;
    case 'twitter':
      url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(`🔥 Check out my Tactical Soccer Accumulator slip!\n\n${deepLink}`)}`;
      break;
    case 'sms':
      url = `sms:?&body=${encodedText}`;
      break;
    case 'email':
      url = `mailto:?subject=${encodeURIComponent(slipTitle)}&body=${encodedText}`;
      break;
    default:
      return false;
  }

  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  }

  return false;
}
