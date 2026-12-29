"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal } from "@/components/ui/Reveal";
import { eyebrow, sectionWrap } from "@/components/ui/styles";
import {
  EMAIL,
  LINKEDIN_URL,
  PHONE_HREF,
  PHONE_LABEL,
} from "@/constants/profile";
import { cn } from "@/lib/cn";
import { ContactReel } from "./ContactReel";

const linkRow =
  "flex min-h-16.5 items-center gap-3.75 border-b border-line py-4 text-[12px] tablet:gap-2.25 phone:min-h-16 phone:gap-3.75 phone:py-3";
const linkIcon =
  "size-7.25 rounded-full border border-[#6b1b24] p-1.5 text-accent phone:size-7.75 phone:p-1.75";
const linkText = "min-w-0 flex-1 wrap-anywhere";
const linkLabel = "mb-1.25 block text-[9px] text-muted phone:mb-1";

export function Contact() {
  return (
    <section
      id="contact"
      className={cn(
        sectionWrap,
        "bg-[linear-gradient(110deg,#0e0a0a,#090909_60%)] pb-7 pt-12.5 narrow:py-9.5 phone:py-7.5",
      )}
    >
      <div className="grid grid-cols-[1fr_1fr_1.15fr] items-center gap-11.25 tablet:grid-cols-3 tablet:gap-6.25 narrow:grid-cols-[1fr_1.1fr] narrow:gap-x-8.75 narrow:gap-y-6.25 phone:grid-cols-1 phone:gap-5">
        <Reveal>
          <span
            className={cn(
              eyebrow,
              "mb-5 block text-[9px] text-muted phone:mb-4 phone:text-[8px]",
            )}
          >
            04 / YOUR NEXT PROJECT
          </span>
          <h2 className="mb-5 font-display text-[clamp(40px,4.4vw,70px)] font-normal leading-[1.07] tracking-[-0.02em] narrow:text-[54px] phone:mb-4.25 phone:leading-[1.08] tiny:text-[49px]">
            LET’S WORK
            <br />
            TOGETHER<span className="text-accent">.</span>
          </h2>
          <p className="text-[13px] leading-[1.8] text-muted phone:text-[12px]">
            Have a product to build?
            <br />
            Let’s make something worth using.
          </p>
          <Magnetic
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5.5 inline-flex min-h-11 items-center gap-3 text-[10px] text-accent phone:mt-3.75"
          >
            <span className="flex size-8.75 items-center justify-center rounded-full border border-[#6b1b24] transition-colors duration-300 group-hover:bg-[#59111c]">
              <ArrowUpRight size={21} />
            </span>
            START A CONVERSATION
          </Magnetic>
        </Reveal>
        <Reveal className="pt-7.5 narrow:pt-3.75 phone:pt-0" delay={0.1}>
          <a
            className={cn(linkRow, "hover:text-accent")}
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <LinkedinIcon className={linkIcon} />
            <span className={linkText}>
              <small className={linkLabel}>LINKEDIN</small>Andre Saftari
            </span>
            <ArrowUpRight
              size={16}
              className="text-muted tablet:hidden phone:ml-auto phone:block"
            />
          </a>
          <a
            className={cn(linkRow, "hover:text-accent")}
            href={`mailto:${EMAIL}`}
          >
            <Mail className={linkIcon} />
            <span className={linkText}>
              <small className={linkLabel}>EMAIL</small>
              {EMAIL}
            </span>
            <ArrowUpRight
              size={16}
              className="text-muted tablet:hidden phone:ml-auto phone:block"
            />
          </a>
          <a className={cn(linkRow, "hover:text-accent")} href={PHONE_HREF}>
            <Phone className={linkIcon} />
            <span className={linkText}>
              <small className={linkLabel}>PHONE</small>
              {PHONE_LABEL}
            </span>
            <ArrowUpRight
              size={16}
              className="text-muted tablet:hidden phone:ml-auto phone:block"
            />
          </a>
          <div className={linkRow}>
            <MapPin className={linkIcon} />
            <span className={linkText}>
              <small className={linkLabel}>BASED IN</small>Jakarta, Indonesia
            </span>
          </div>
        </Reveal>
        <ContactReel />
      </div>
    </section>
  );
}
