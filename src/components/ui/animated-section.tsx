"use client";

import { cn } from "@/lib/utils";
import { type HTMLAttributes, useEffect, useRef, useState } from "react";

interface AnimatedSectionProps extends HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
}

export function AnimatedSection({
  as: Tag = "section",
  className,
  children,
  ...props
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn(
        "transform transition-all duration-700 ease-out",
        "opacity-0 translate-y-8",
        isVisible && "opacity-100 translate-y-0",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
