"use client";

import Image from "next/image";
import { useTheme } from "@/components/ui/ThemeProvider";

export function Figure({ sizes = "190px" }: { sizes?: string }) {
  const { theme } = useTheme();
  const isForest = theme === "forest";

  return (
    <Image
      key={theme}
      className={isForest ? "figure figure-forest" : "figure figure-themed"}
      src={isForest ? "/brand/identity-original.jpg" : `/brand/identity-${theme}.png`}
      width={640}
      height={640}
      alt=""
      sizes={sizes}
    />
  );
}
