"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import { EASE } from "@/constants/motion";
import { CV_PATH } from "@/constants/profile";
import { useMotionEnabled } from "@/hooks/use-motion";

const statRow =
  "flex items-center gap-4.25 border-b border-line py-3 tablet:gap-2 narrow:flex-col narrow:items-start narrow:gap-1.25 phone:gap-0.75 phone:py-1.75";
const statValue =
  "min-w-17.5 font-display text-[52px] font-normal leading-[1.02] tracking-[-0.03em] text-accent tablet:min-w-14.5 tablet:text-[46px] narrow:text-[40px] phone:text-[36px] phone:leading-none";
const statLabel =
  "text-[9px] leading-normal text-muted tablet:text-[8px] tiny:text-[7px]";

const stats: { value: string; label: [string, string] }[] = [
  { value: "2", label: ["PLATFORMS:", "WEB & MOBILE"] },
  { value: "4", label: ["CORE", "FRAMEWORKS"] },
];

export function HeroSide() {
  const enabled = useMotionEnabled();
  return (
    <motion.div
      className="absolute bottom-27.5 right-gutter z-3 w-[17%] narrow:bottom-28.75 narrow:w-[18%] phone:bottom-71.25 phone:w-18.5 tiny:bottom-70 tiny:w-15.75"
      initial={enabled ? { opacity: 0, x: 30 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1, delay: 0.55, ease: EASE }}
    >
      <div className="mb-11.25 flex items-center gap-4.25 tablet:gap-2.5 narrow:mb-13.75 phone:hidden">
        <span
          className="flex size-11.25 shrink-0 items-center justify-center rounded-full border border-[#87212b] text-[34px] text-accent tablet:size-8.5 tablet:text-[25px] narrow:hidden"
          aria-hidden="true"
        >
          ✳
        </span>
        <p className="text-[12px] leading-[1.6] tablet:text-[10px]">
          Clean code.
          <br />
          Thoughtful products.
        </p>
      </div>
      <div className="-mx-3 bg-[linear-gradient(90deg,#090909b8,#090909e8)] px-3">
        {stats.map(({ value, label }) => (
          <div key={value} className={statRow}>
            <span className={statValue}>{value}</span>
            <p className={statLabel}>
              {label[0]}
              <br />
              {label[1]}
            </p>
          </div>
        ))}
        <div className={statRow}>
          <span className={statValue}>
            100<span className="text-[30px] phone:text-[22px]">%</span>
          </span>
          <a
            href="#experience"
            aria-label="See Andre Saftari's experience"
            className="flex min-h-11 items-center gap-2.25 text-[9px] text-ink hover:text-accent phone:gap-1.5 phone:text-[7px] tiny:gap-1 tiny:text-[6px]"
          >
            REMOTE-FIRST
            <ArrowUpRight size={12} className="text-accent" />
          </a>
        </div>
        <a
          href={CV_PATH}
          download
          className="mt-2 flex min-h-11 items-center gap-2.75 text-[10px] hover:text-accent tablet:text-[9px] phone:justify-start phone:gap-0 phone:text-[0px]"
        >
          <Download
            size={16}
            className="text-accent narrow:w-3.25 phone:size-4.25"
          />
          <span>DOWNLOAD CV</span>
        </a>
      </div>
    </motion.div>
  );
}
