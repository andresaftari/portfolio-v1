import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { eyebrow } from "@/components/ui/styles";
import { skills, software } from "@/constants/profile";
import { cn } from "@/lib/cn";
import { panelHeading } from "./styles";

const rowClass =
  "grid grid-cols-[1fr_auto] gap-1.5 border-b border-line py-3.5 text-[12px] phone:gap-1.25 phone:py-3";
const rowText =
  "col-span-full text-[12px] leading-[1.6] text-muted tablet:text-[11px] phone:text-[12px]";
const labelClass = cn(eyebrow, "text-[10px] text-accent phone:text-[9px]");

export function FocusPanel() {
  return (
    <Reveal className="pb-8.5 pr-8.75 pt-7.25 tablet:pr-5.5 narrow:pb-6.25 phone:py-6 phone:pr-0">
      <h3 className={panelHeading}>FOCUS & SKILLS</h3>
      <p className={labelClass}>FOCUS</p>

      <div className={rowClass}>
        <strong className="font-semibold">Software Engineer</strong>
        <span className="text-[10px] text-accent">Remote</span>
        
        <p className={rowText}>
          Going Macro SRL, through its software house Cerulean Studio.
        </p>
      </div>

      <div className={rowClass}>
        <strong className="font-semibold">Mobile</strong>
        <p className={rowText}>Flutter · iOS · Android · PWA</p>
      </div>

      <div className={rowClass}>
        <strong className="font-semibold">Back-End</strong>
        <p className={rowText}>ExpressJS · NestJS</p>
      </div>
      
      <p className={cn(labelClass, "mb-3.5 mt-6 phone:mt-5.25")}>
        TECH TOOLKIT
      </p>
      
      <div className="flex flex-wrap gap-1.75 phone:gap-1.5">
        {skills.map((skill) => (
          <span
            key={skill}
            className="border border-[#30282a] px-2.25 py-1.5 text-[10px] leading-[1.4] text-[#c2bdb9] phone:px-2"
          >
            {skill}
          </span>
        ))}
      </div>
      
      <div className="mt-6 flex gap-3.5 phone:mt-5 phone:gap-4.5">
        {software.map(([file, name]) => (
          <Image
            key={file}
            src={`/Asset/svg/${file}.svg`}
            alt={name}
            title={name}
            width={28}
            height={28}
            className="size-6.5 opacity-80 transition-[opacity,translate] duration-300 hover:-translate-y-0.75 hover:opacity-100 phone:size-6.25"
          />
        ))}
      </div>
    </Reveal>
  );
}
