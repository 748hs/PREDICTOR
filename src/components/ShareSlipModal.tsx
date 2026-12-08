import React, { useState, useMemo } from 'react';
import { BetSelection } from '../types';
import {
  encodeSlipToDeepLink,
  generateShareSlipText,
  triggerSocialShare
} from '../utils/slipSharing';
import { copyTextToClipboard } from '../utils/copyHelpers';
import {
  X,
  Share2,
  Copy,
  Check,
  Link,
  MessageCircle,
  Send,
  Twitter,
  Mail,
  Smartphone,
  Sparkles,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

interface ShareSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  selections: BetSelection[];
  stake?: number;
  currency?: string;
  onShowToast?: (msg: string) => void;
}

export const ShareSlipModal: React.FC<ShareSlipModalProps> = ({
  isOpen,
  onClose,
  selections,
  stake = 10,
  currency = '$',
  onShowToast
}) => {
  const [includeStake, setIncludeStake] = useState<boolean>(true);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const totalOdds = useMemo(() => {
    let odds = 1;
    selections.forEach(s => { odds *= s.odds; });
    return Number(odds.toFixed(2));
  }, [selections]);

  const deepLink = useMemo(() => {
    if (!isOpen || selections.length === 0) return '';
    return encodeSlipToDeepLink(selections, includeStake ? stake : undefined, currency);
  }, [isOpen, selections, includeStake, stake, currency]);

  const shareText = useMemo(() => {
    if (!isOpen || selections.length === 0) return '';
    return generateShareSlipText(selections, includeStake ? stake : 10, currency, true);
  }, [isOpen, selections, includeStake, stake, currency]);

  if (!isOpen || selections.length === 0) return null;

  const handleCopyLink = async () => {
    const success = await copyTextToClipboard(deepLink);
    if (success) {
      setCopiedLink(true);
      if (onShowToast) onShowToast('Deep link copied! Friends can open it to load this exact slip.');
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleCopyText = async () => {
    const success = await copyTextToClipboard(shareText);
    if (success) {
      setCopiedText(true);
      if (onShowToast) onShowToast('Full slip message & link copied to clipboard!');
      setTimeout(() => setCopiedText(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    const hasNative = typeof navigator !== 'undefined' && !!navigator.share;
    if (hasNative) {
      await triggerSocialShare('native', shareText, deepLink, `${selections.length}-Fold Tactical Accumulator`);
    } else {
      handleCopyText();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/90">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white flex items-center space-x-2">
                <span>Share Bet Slip</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-mono">
                  {selections.length} Legs • {totalOdds}x
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Send this accumulator to friends via deep link or social chat.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">

          {/* Deep Link Quick Box */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center justify-between">
              <span className="flex items-center space-x-1.5">
                <Link className="w-3.5 h-3.5 text-emerald-400" />
                <span>One-Tap Deep Link</span>
              </span>
              <span className="text-[11px] text-emerald-400 font-normal">
                Auto-loads into their slip drawer
              </span>
            </label>

            <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl p-1.5 pl-3">
              <span className="text-xs font-mono text-slate-400 truncate flex-1 select-all">
                {deepLink}
              </span>
              <button
                type="button"
                id="btn-copy-deep-link"
                onClick={handleCopyLink}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1.5 transition shrink-0 ${
                  copiedLink
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700'
                }`}
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Social Quick Share Buttons */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Instant Share Channels
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              
              {/* WhatsApp */}
              <button
                type="button"
                id="btn-share-whatsapp"
                onClick={() => triggerSocialShare('whatsapp', shareText, deepLink)}
                className="p-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-800/40 hover:border-emerald-500/60 text-emerald-300 flex flex-col items-center justify-center space-y-1 transition text-xs font-medium"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp</span>
              </button>

              {/* Telegram */}
              <button
                type="button"
                id="btn-share-telegram"
                onClick={() => triggerSocialShare('telegram', shareText, deepLink)}
                className="p-2.5 rounded-xl bg-sky-950/40 hover:bg-sky-900/50 border border-sky-800/40 hover:border-sky-500/60 text-sky-300 flex flex-col items-center justify-center space-y-1 transition text-xs font-medium"
              >
                <Send className="w-4 h-4 text-sky-400" />
                <span>Telegram</span>
              </button>

              {/* X / Twitter */}
              <button
                type="button"
                id="btn-share-twitter"
                onClick={() => triggerSocialShare('twitter', shareText, deepLink)}
                className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 flex flex-col items-center justify-center space-y-1 transition text-xs font-medium"
              >
                <Twitter className="w-4 h-4 text-slate-300" />
                <span>Twitter / X</span>
              </button>

              {/* SMS / Messages */}
              <button
                type="button"
                id="btn-share-sms"
                onClick={() => triggerSocialShare('sms', shareText, deepLink)}
                className="p-2.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/50 border border-purple-800/40 hover:border-purple-500/60 text-purple-300 flex flex-col items-center justify-center space-y-1 transition text-xs font-medium"
              >
                <Smartphone className="w-4 h-4 text-purple-400" />
                <span>SMS</span>
              </button>
            </div>
          </div>

          {/* Shareable Text Block Preview */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Shareable Text Message
              </label>
              <label className="flex items-center space-x-2 text-xs text-slate-400 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeStake}
                  onChange={(e) => setIncludeStake(e.target.checked)}
                  className="rounded border-slate-700 text-emerald-500 focus:ring-emerald-500 bg-slate-950"
                />
                <span>Include stake calculation</span>
              </label>
            </div>

            <pre className="w-full h-44 p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono overflow-y-auto whitespace-pre-wrap leading-relaxed select-all">
              {shareText}
            </pre>
          </div>

          {/* Quick Info Box */}
          <div className="flex items-center space-x-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300">
            <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>
              Anyone with this link will have this {selections.length}-game accumulator automatically loaded into their slip when they click it.
            </span>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800 bg-slate-900/90 gap-3">
          <button
            type="button"
            onClick={handleNativeShare}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 flex items-center space-x-2 transition"
          >
            <Share2 className="w-4 h-4" />
            <span>Share via Device</span>
          </button>

          <button
            type="button"
            id="btn-copy-full-share-text"
            onClick={handleCopyText}
            className={`px-5 py-2.5 rounded-xl text-xs font-black flex items-center space-x-2 transition shadow-lg ${
              copiedText
                ? 'bg-emerald-500 text-slate-950 shadow-emerald-500/20'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20 active:scale-95'
            }`}
          >
            {copiedText ? (
              <>
                <Check className="w-4 h-4 stroke-[3]" />
                <span>Text Block Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Share Text</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
