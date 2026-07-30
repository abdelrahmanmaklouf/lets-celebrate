import { useState } from "react";
import { motion } from "framer-motion";

interface ReplayShareProps {
  personName: string;
  eventType: string;
  onReplay: () => void;
}

export default function ReplayShare({ personName, eventType, onReplay }: ReplayShareProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: `${eventType} Celebration for ${personName}`,
      text: `A cinematic ${eventType.toLowerCase()} celebration made for ${personName}. Come take a look!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed — fall back to clipboard.
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable — silently ignore, link remains visible in the address bar.
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <span className="text-xs uppercase tracking-[0.4em] text-gold-soft">
        The Celebration
      </span>
      <h2 className="mt-4 font-script text-5xl text-gold-gradient sm:text-6xl">
        Forever cherished
      </h2>
      <p className="mt-5 max-w-md font-display text-base italic text-ivory-dim sm:text-lg">
        Wishing {personName} a {eventType.toLowerCase()} as radiant as the joy they bring to
        everyone around them.
      </p>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <button
          onClick={onReplay}
          className="rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-soft px-8 py-3 text-xs font-medium uppercase tracking-[0.35em] text-void shadow-[0_10px_30px_-8px_rgba(203,161,53,0.6)] transition-transform hover:scale-105"
        >
          Replay
        </button>
        <button
          onClick={handleShare}
          className="rounded-full border border-gold/40 px-8 py-3 text-xs uppercase tracking-[0.35em] text-gold-light transition-colors hover:bg-gold/10"
        >
          {copied ? "Link copied" : "Share"}
        </button>
      </div>
    </motion.div>
  );
}
