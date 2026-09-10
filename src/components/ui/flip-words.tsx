"use client";
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FlipWords = ({
  words,
  duration = 3000,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const startAnimation = useCallback(() => {
    const nextIndex = (words.indexOf(currentWord) + 1) % words.length;
    setCurrentWord(words[nextIndex]);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (!isAnimating) {
      const timer = setTimeout(() => {
        startAnimation();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isAnimating, duration, startAnimation]);

  const wordsList = currentWord.split(" ");

  return (
    <div className="relative w-full grid grid-cols-1 grid-rows-1 place-items-center select-none overflow-visible">
      <AnimatePresence
        onExitComplete={() => {
          setIsAnimating(false);
        }}
      >
        <motion.div
          key={currentWord}
          initial={{
            opacity: 0,
            y: 15,
            filter: "blur(8px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 10,
          }}
          exit={{
            opacity: 0,
            y: -45,
            x: 35,
            filter: "blur(8px) drop-shadow(0 -10px 25px rgba(255,255,255,0.85))",
            scale: 1.7,
            transition: {
              type: "spring",
              stiffness: 100,
              damping: 10,
              duration: 0.4,
            },
          }}
          className={cn(
            "col-start-1 row-start-1 flex items-center justify-center text-center select-none whitespace-nowrap will-change-transform",
            className
          )}
        >
          {wordsList.map((word, wordIndex) => (
            <span
              key={word + wordIndex}
              className="inline-flex items-center whitespace-nowrap"
            >
              {word.split("").map((letter, letterIndex) => (
                <motion.span
                  key={word + letterIndex}
                  initial={{
                    opacity: 0,
                    y: 15,
                    filter: "blur(8px)",
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  transition={{
                    delay: wordIndex * 0.18 + letterIndex * 0.035,
                    duration: 0.25,
                    type: "spring",
                    stiffness: 120,
                    damping: 12,
                  }}
                  className="inline-block"
                >
                  {letter}
                </motion.span>
              ))}
              {wordIndex < wordsList.length - 1 && (
                <span className="inline-block">&nbsp;</span>
              )}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
