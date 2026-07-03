import type { HTMLAttributes, ReactNode } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  as?: "div" | "section" | "article";
};

export function Card({ children, className = "", as: Component = "div", ...props }: CardProps) {
  return (
    <Component
      className={`rounded-[28px] border border-border/60 bg-card/82 p-5 shadow-[0_20px_60px_rgba(8,17,31,0.08)] backdrop-blur-xl transition duration-300 dark:shadow-[0_22px_70px_rgba(0,0,0,0.34)] ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
