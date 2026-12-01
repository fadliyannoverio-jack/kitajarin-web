"use client";

import React from "react";
import { MotionConfig } from "motion/react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", visualDuration: 0.22, bounce: 0.2 }}
    >
      {children}
    </MotionConfig>
  );
}
