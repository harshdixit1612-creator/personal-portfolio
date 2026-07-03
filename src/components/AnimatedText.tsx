import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import type { CSSProperties } from 'react';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

function CharSpan({ char, index, total, scrollYProgress }: {
  char: string;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible">{char === ' ' ? '\u00A0' : char}</span>
      <motion.span
        className="absolute left-0 top-0"
        style={{ opacity }}
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const totalChars = text.length;
  const words = text.split(' ');
  let charIndex = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wIdx) => {
        const wordChars = word.split('');
        const hasSpace = wIdx < words.length - 1;

        return (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {wordChars.map((char, cIdx) => {
              const idx = charIndex++;
              return (
                <CharSpan
                  key={cIdx}
                  char={char}
                  index={idx}
                  total={totalChars}
                  scrollYProgress={scrollYProgress}
                />
              );
            })}
            {hasSpace && (
              <CharSpan
                char=" "
                index={charIndex++}
                total={totalChars}
                scrollYProgress={scrollYProgress}
              />
            )}
          </span>
        );
      })}
    </p>
  );
}
