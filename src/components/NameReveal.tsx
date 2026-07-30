import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { calculateAge } from "../lib/age";

interface NameRevealProps {
  personName: string;
  eventType: string;
  eventDate: string;
  onContinue: () => void;
}

export default function NameReveal({
  personName,
  eventType,
  eventDate,
  onContinue,
}: NameRevealProps) {
  const age = calculateAge(eventDate);
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowContinue(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <motion.span
        initial={{ opacity: 0, letterSpacing: "0.1em" }}
        animate={{ opacity: 1, letterSpacing: "0.5em" }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-xs uppercase text-gold-soft"
      >
        Happy {eventType}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.3, delay: 0.4, ease: "easeOut" }}
        className="relative mt-4 font-script text-7xl text-gold-gradient sm:text-8xl md:text-9xl"
      >
        {personName}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
          className="absolute -bottom-2 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      </motion.h1>

      {age > 0 && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="mt-8 font-display text-lg italic text-ivory-dim sm:text-xl"
        >
          Celebrating {age} wonderful{" "}
          <span className="text-gold-light">{age === 1 ? "year" : "years"}</span> of you
        </motion.p>
      )}

      {showContinue && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={onContinue}
          className="mt-14 rounded-full border border-gold/40 px-8 py-3 text-xs uppercase tracking-[0.35em] text-gold-light transition-colors hover:bg-gold/10"
        >
          Continue the story
        </motion.button>
      )}
    </motion.div>
  );
}
