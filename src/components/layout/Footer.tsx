import { ArrowUpRight } from "lucide-react";
import { cacheLife } from "next/cache";
import { LinkedinIcon } from "@/components/ui/LinkedinIcon";
import { LINKEDIN_URL } from "@/constants/profile";
import { Wordmark } from "./Wordmark";

export async function Footer() {
  "use cache";
  cacheLife("days");
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-[1800px] items-center justify-between gap-4.5 px-gutter py-5.75 phone:flex-wrap phone:gap-x-3.75 phone:gap-y-0.75 phone:pb-[calc(17px+env(safe-area-inset-bottom,0px))] phone:pt-4.25">
      <Wordmark variant="footer" />
      <span className="text-[9px] text-muted phone:order-3 phone:basis-full phone:text-[8px] phone:leading-[1.8] phone:text-[#9f9799]">
        © {year} ANDRE SAFTARI. BUILT WITH CARE.
      </span>
      <div className="flex gap-2.5 narrow:gap-0.5 phone:ml-auto">
        <a
          className="flex h-11 w-11 items-center justify-center hover:text-accent narrow:w-9.5 phone:w-11"
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Andre Saftari on LinkedIn"
        >
          <LinkedinIcon size={17} />
        </a>
        <a
          className="flex h-11 w-11 items-center justify-center hover:text-accent narrow:w-9.5 phone:w-11"
          href="#home"
          aria-label="Back to top"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>
    </footer>
  );
}
