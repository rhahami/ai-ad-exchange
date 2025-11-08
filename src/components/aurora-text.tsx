import * as React from "react";

import clsx from "clsx";

type AuroraTextProps = {
  children: React.ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
};

// AuroraText component for animated gradient text
export function AuroraText({
  children,
  className,
  colors = ["#3b82f6", "#60a5fa", "#8b5cf6", "#a78bfa", "#ec4899", "#f472b6", "#3b82f6", "#60a5fa"], // Default gradient
  speed = 1,
}: AuroraTextProps) {
  return (
    <span
      className={clsx(
        "relative inline-block bg-clip-text text-transparent font-extrabold",
        className
      )}
      style={{
        backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
        backgroundSize: "200% 100%",
        animation: `aurora-shift ${8 / speed}s ease-in-out infinite`,
      }}
    >
      {children}
      <style jsx>{`
        @keyframes aurora-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </span>
  );
}

