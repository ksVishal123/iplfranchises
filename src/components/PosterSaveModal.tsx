import React, { useEffect, useState } from 'react';
import { Check, Download, Share2, Smartphone, X } from 'lucide-react';
import type { GeneratedPoster } from '../utils/posterExport';
import { sharePosterNative } from '../utils/posterExport';

interface PosterSaveModalProps {
  poster: GeneratedPoster | null;
  onClose: () => void;
}

export const PosterSaveModal: React.FC<PosterSaveModalProps> = ({ poster, onClose }) => {
  const [shared, setShared] = useState(false);
  const [canShareFile, setCanShareFile] = useState(false);

  useEffect(() => {
    if (!poster) return;
    setShared(false);
    try {
      const file = new File([poster.blob], poster.filename, { type: 'image/jpeg' });
      const hasShare = typeof navigator.share === 'function';
      const canShare =
        typeof navigator.canShare === 'function' ? navigator.canShare({ files: [file] }) : true;
      setCanShareFile(hasShare && canShare);
    } catch {
      setCanShareFile(false);
    }
  }, [poster]);

  if (!poster) return null;

  const handleShare = async () => {
    const ok = await sharePosterNative(poster);
    if (ok) {
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-md flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#0C101A] shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="min-w-0">
            <h3 className="truncate font-display text-2xl font-black uppercase text-white">
              {poster.title}
            </h3>
            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Smartphone className="h-3.5 w-3.5 text-[#F5D061]" />
              Tap Save / Share or long-press image to save to Gallery
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-3 rounded-xl border border-white/12 bg-white/[0.04] p-2 text-slate-300 hover:text-white"
            aria-label="Close poster preview"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Rendered HD Poster Image (long-pressable on iOS & Android!) */}
        <div className="flex-1 overflow-y-auto bg-black/60 p-4">
          <img
            src={poster.url}
            alt={poster.title}
            className="mx-auto max-h-[58vh] w-auto rounded-2xl border border-white/15 object-contain shadow-2xl select-all"
          />
        </div>

        {/* Mobile Action Buttons */}
        <div className="space-y-2.5 border-t border-white/10 bg-[#0A0D16] p-4">
          {canShareFile && (
            <button
              type="button"
              onClick={handleShare}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FCE588] via-[#F5D061] to-[#D4AF37] py-3.5 text-xs font-black uppercase tracking-[0.16em] text-black shadow-lg active:scale-[0.99]"
            >
              {shared ? (
                <>
                  <Check className="h-4 w-4" /> Saved / Shared!
                </>
              ) : (
                <>
                  <Share2 className="h-4 w-4" /> Save to Photos / Share
                </>
              )}
            </button>
          )}

          <a
            href={poster.url}
            download={poster.filename}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/20 py-3 text-xs font-extrabold uppercase tracking-[0.14em] text-emerald-200 hover:bg-emerald-500/30 active:scale-[0.99]"
          >
            <Download className="h-4 w-4" /> Download Image ({Math.max(1, Math.round(poster.blob.size / 1024))} KB)
          </a>
        </div>
      </div>
    </div>
  );
};
