import type { Experience, ProcessStep, SideProject } from "@/types/project";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/prasidya-pramadresana-saftari";
export const LINKEDIN_LABEL = "linkedin.com/in/prasidya-pramadresana-saftari";
export const EMAIL = "andresaftari@gmail.com";
export const PHONE_LABEL = "+62 838 7099 2897";
export const PHONE_HREF = "tel:+6283870992897";
export const CV_PATH = "/Asset/cv/Andre_Saftari_CV.pdf";
export const PORTRAIT_PATH = "/Asset/img/andre-portrait.jpg";

export const desktopNav: [string, string][] = [
  ["portfolio", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export const mobileNav: [string, string][] = [
  ["home", "Home"],
  ["portfolio", "Work"],
  ["about", "About"],
  ["experience", "Experience"],
  ["contact", "Contact"],
];

export const experiences: Experience[] = [
  {
    date: "05/2024 - PRESENT",
    title: "Software Engineer",
    place: "Going Macro SRL · Como, Italy (Remote)",
    text: "Developing and deploying iOS and Android apps and progressive web apps as a freelance developer through Cerulean Studio, Going Macro's software house, with front-end and back-end teams across its partners worldwide.",
  },
  {
    date: "08/2023 - 05/2024",
    title: "Founding Team Member",
    place: "Ecodify.id · Indonesia",
    text: "Part of the pioneering team that built the Ecodify.id startup with colleagues.",
  },
  {
    date: "10/2021 - 05/2024",
    title: "Flutter Mobile Developer",
    place: "Telkom University · Bandung, Indonesia",
    text: "Contract front-end mobile developer on MyTel-U Mobile, the university super app for iOS and Android. Researched new features and implemented new UI for upcoming releases.",
  },
  {
    date: "03/2022 - 11/2022",
    title: "iOS Mobile Developer",
    place: "Telkom University · Bandung, Indonesia",
    text: "Developed the iOS front end of MyTel-U Mobile, designed for easy access by employees, lecturers and students.",
  },
];

export const sideProjects: SideProject[] = [
  {
    title: "Budgee",
    year: "iOS · Swift",
    image: "/Asset/img/projects/budgee.png",
    description:
      "A local-only, privacy-first iOS budgeting app built in Swift.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    num: "01",
    title: "THE IDEA",
    text: "Listening to your goals. Defining the problem, the users and the outcome that matters.",
  },
  {
    num: "02",
    title: "THE PLAN",
    text: "Scoping the work, choosing the right stack, and mapping a clear path to delivery.",
  },
  {
    num: "03",
    title: "THE BUILD",
    text: "Writing clean, maintainable front-end and mobile code in small, reviewable steps.",
  },
  {
    num: "04",
    title: "THE POLISH",
    text: "Refining performance, accessibility and the details that make a product feel right.",
  },
  {
    num: "05",
    title: "THE LAUNCH",
    text: "Final review, release, and support after launch, so it holds up in the real world.",
  },
];

/** Tool icons shown under the skills, as [file name in `public/Asset/svg`, label]. */
export const software: [string, string][] = [
  ["flutter", "Flutter"],
  ["swift", "Swift"],
  ["android", "Android"],
  ["express", "Express"],
  ["nestjs", "NestJS"],
];

export const skills: string[] = [
  "Flutter",
  "iOS (Native)",
  "Android (Native)",
  "Multiplatform Apps",
  "Progressive Web Apps",
  "ExpressJS",
  "NestJS",
  "IoT",
  "Machine Learning",
  "Data Science",
  "Photography & Videography",
];
