"use client";

import { useEffect, useRef } from "react";

type LoaderSignalDotProps = {
  readout?: string;
  brand?: string;
  introDelay?: number;
  onComplete?: () => void;
};

const LoaderSignalDot = ({ onComplete }: LoaderSignalDotProps) => {
  const finish = useRef(onComplete);

  useEffect(() => {
    finish.current = onComplete;
  });

  useEffect(() => {
    finish.current?.();
  }, []);

  return null;
};

export default LoaderSignalDot;
