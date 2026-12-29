"use client";

import { ArrowDown } from "lucide-react";
import { PlayCircle } from "@/components/ui/PlayCircle";
import { featuredProjects } from "@/constants/projects";
import { useProjectDialog } from "@/hooks/use-project-dialog";

export function HeroBottom() {
  const { open } = useProjectDialog();
  const featured = featuredProjects[0];
  return (
    <div className="absolute inset-x-gutter bottom-0 z-5 flex h-15.75 items-center justify-between border-t border-line bg-[linear-gradient(0deg,#090909_60%,#09090988)] text-[10px] phone:h-13.75 phone:text-[9px]">
      <button
        type="button"
        className="group flex min-h-11 items-center gap-3.25 text-[10px] phone:gap-2 phone:text-[9px]"
        onClick={() => featured && open(featured)}
      >
        <PlayCircle
          size={12}
          className="size-8 group-hover:bg-accent phone:size-6.75"
        />
        VIEW FEATURED WORK
        <span className="ml-2.5 text-[8px] text-muted narrow:hidden">
          WEB / MOBILE
        </span>
      </button>
      <span className="flex items-center gap-4.5 text-[9px] text-muted narrow:gap-2 phone:gap-1.75 phone:text-[7px]">
        SCROLL TO DISCOVER{" "}
        <ArrowDown size={13} className="text-accent phone:w-2.5" />
      </span>
      <span className="text-[10px] text-muted phone:hidden">SELECTED WORK</span>
    </div>
  );
}
