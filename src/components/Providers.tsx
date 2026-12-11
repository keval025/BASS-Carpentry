"use client";
import { MotionConfig } from "framer-motion";
import SmoothScroll from "@/components/fx/SmoothScroll";
import Preloader from "@/components/fx/Preloader";
import TapeProgress from "@/components/fx/TapeProgress";
import Cursor from "@/components/fx/Cursor";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <SmoothScroll />
      <TapeProgress />
      <Cursor />
      {children}
    </MotionConfig>
  );
}
