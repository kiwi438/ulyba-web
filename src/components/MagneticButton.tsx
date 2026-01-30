import React, { forwardRef } from "react";
import { useMagneticEffect } from "@/hooks/useMagneticEffect";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
  as?: "button" | "a";
  href?: string;
}

const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  ({ children, className, strength = 0.3, as = "button", href, onClick, ...props }, forwardedRef) => {
    const { ref, position, handlers } = useMagneticEffect(strength);

    const style = {
      transform: `translate(${position.x}px, ${position.y}px)`,
      transition: position.x === 0 && position.y === 0 
        ? "transform 0.3s cubic-bezier(0.33, 1, 0.68, 1)" 
        : "transform 0.1s ease-out",
    };

    const combinedRef = (node: HTMLButtonElement | null) => {
      (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    if (as === "a" && href) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          className={cn("inline-block", className)}
          style={style}
          {...handlers}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={combinedRef}
        className={cn("inline-block", className)}
        style={style}
        onClick={onClick}
        {...handlers}
        {...props}
      >
        {children}
      </button>
    );
  }
);

MagneticButton.displayName = "MagneticButton";

export default MagneticButton;
