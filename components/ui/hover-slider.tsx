"use client";

import * as React from "react";
import { HTMLMotionProps, MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface TextStaggerHoverProps {
  text: string;
  index: number;
}

interface HoverSliderImageProps {
  index: number;
  imageUrl: string;
}

interface HoverSliderContextValue {
  activeSlide: number;
  changeSlide: (index: number) => void;
}

const VIRAMA = "\u094D";

/**
 * Splits text into user-perceived characters. `split("")` would tear Devanagari
 * vowel signs off their consonants, so this uses grapheme clusters and also keeps
 * virama conjuncts (e.g. "ञ्च", "क्ष") together so they shape correctly.
 */
function splitText(text: string): string[] {
  const segments =
    typeof Intl !== "undefined" && "Segmenter" in Intl
      ? Array.from(
          new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(
            text,
          ),
          (s) => s.segment,
        )
      : Array.from(text);

  const characters: string[] = [];
  for (const segment of segments) {
    const last = characters[characters.length - 1];
    if (last?.endsWith(VIRAMA)) {
      characters[characters.length - 1] = last + segment;
    } else {
      characters.push(segment);
    }
  }
  return characters;
}

const HoverSliderContext = React.createContext<
  HoverSliderContextValue | undefined
>(undefined);

export function useHoverSliderContext() {
  const context = React.useContext(HoverSliderContext);
  if (context === undefined) {
    throw new Error("useHoverSliderContext must be used within a HoverSlider");
  }
  return context;
}

export const HoverSlider = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  const [activeSlide, setActiveSlide] = React.useState<number>(0);
  const changeSlide = React.useCallback(
    (index: number) => setActiveSlide(index),
    [],
  );
  const value = React.useMemo(
    () => ({ activeSlide, changeSlide }),
    [activeSlide, changeSlide],
  );

  return (
    <HoverSliderContext.Provider value={value}>
      <div ref={ref} className={className} {...props}>
        {children}
      </div>
    </HoverSliderContext.Provider>
  );
});
HoverSlider.displayName = "HoverSlider";

export const TextStaggerHover = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement> & TextStaggerHoverProps
>(({ text, index, className, onMouseEnter, ...props }, ref) => {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const characters = React.useMemo(() => splitText(text), [text]);
  const isActive = activeSlide === index;

  return (
    <span
      ref={ref}
      className={cn("relative inline-block origin-bottom", className)}
      onMouseEnter={(e) => {
        changeSlide(index);
        onMouseEnter?.(e);
      }}
      {...props}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {characters.map((char, i) => (
          <span
            key={`${char}-${i}`}
            className="relative -my-[0.3em] inline-block overflow-hidden py-[0.3em] align-bottom"
          >
            <MotionConfig
              transition={{
                delay: i * 0.025,
                duration: 0.3,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <motion.span
                className="inline-block opacity-20"
                initial={{ y: "0%" }}
                animate={isActive ? { y: "-150%" } : { y: "0%" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
              <motion.span
                className="absolute left-0 top-[0.3em] inline-block opacity-100"
                initial={{ y: "150%" }}
                animate={isActive ? { y: "0%" } : { y: "150%" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            </MotionConfig>
          </span>
        ))}
      </span>
    </span>
  );
});
TextStaggerHover.displayName = "TextStaggerHover";

export const clipPathVariants = {
  visible: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
  },
  hidden: {
    clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
  },
};

export const HoverSliderImageWrap = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "grid overflow-hidden [&>*]:col-start-1 [&>*]:col-end-1 [&>*]:row-start-1 [&>*]:row-end-1 [&>*]:size-full",
      className,
    )}
    {...props}
  />
));
HoverSliderImageWrap.displayName = "HoverSliderImageWrap";

export const HoverSliderImage = React.forwardRef<
  HTMLImageElement,
  HTMLMotionProps<"img"> & HoverSliderImageProps
>(({ index, imageUrl, className, ...props }, ref) => {
  const { activeSlide } = useHoverSliderContext();

  return (
    <motion.img
      ref={ref}
      src={imageUrl}
      className={cn("inline-block align-middle", className)}
      transition={{ ease: [0.33, 1, 0.68, 1], duration: 0.8 }}
      variants={clipPathVariants}
      initial={false}
      animate={activeSlide === index ? "visible" : "hidden"}
      {...props}
    />
  );
});
HoverSliderImage.displayName = "HoverSliderImage";
