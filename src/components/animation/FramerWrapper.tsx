"use client";
import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
type FramerMotionProps = {
  children: React.ReactNode,
  className?: any,
  y?: number
  x?: number
  delay?: number
  duration?: number
  scale?: number
} & React.HTMLAttributes<HTMLDivElement>

function FramerWrapper({ children, delay = 0.25, y = 15, x = 0, duration = 0.20, scale = 0, className, ...props }: FramerMotionProps) {
  const reduceMotion = useReducedMotion();
  const [animateConfig, setAnimateConfig] = useState({
    opacity: 1, y: 0, x: 0
  })
  return (
    <AnimatePresence>
      <motion.div
        initial={reduceMotion ? false : scale === 0 ? { opacity: 0, y: y, x: x, } : { opacity: 0, y: y, x: x, scale: scale }}
        animate={scale === 0 ? { opacity: 1, y: 0, x: 0 } : { opacity: 1, y: 0, x: 0, scale: 1 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ delay: reduceMotion ? 0 : delay, duration: reduceMotion ? 0 : duration }}
        className={className}
      >{children}</motion.div>
    </AnimatePresence>
  );
}

export default FramerWrapper;