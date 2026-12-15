"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Ease = readonly [number, number, number, number];

type NickhoOdometerProps = {
  value?: number | string;
  prefix?: string;
  suffix?: string;
  play?: boolean;
  delay?: number;
  duration?: number;
  stagger?: number;
  ease?: Ease;
  className?: string;
};

const decimalsOf = (value: number) => (String(value).split(".")[1] ?? "").length;

const formatOdometer = (value: number | string, prefix = "", suffix = "") => {
  if (typeof value === "string") return `${prefix}${value}${suffix}`;
  const decimals = decimalsOf(value);
  return `${prefix}${value.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
};

const NickhoOdometer = ({ value = 2480, prefix = "", suffix = "", className }: NickhoOdometerProps) => {
  const text = formatOdometer(value, prefix, suffix);

  return (
    <div className={cn("relative inline-flex whitespace-nowrap leading-[1.1] tabular-nums", className)}>
      <span>{text}</span>
    </div>
  );
};

export default NickhoOdometer;
