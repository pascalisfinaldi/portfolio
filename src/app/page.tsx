"use client";

import TextHighlight from "@/app/components/textHighlight";
import portfolioContentJson from "@/data/portfolio-default.json";
import { useUiStore } from "@/store/useUiStore";
import type {
  PortfolioContent,
  PortfolioExperience,
  PortfolioProject,
} from "@/types/portfolio";
import { AnimatePresence, motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Inter } from "next/font/google";
import { Suspense, useEffect, useMemo, useState } from "react";
import {
  FaArrowLeft,
  FaChevronLeft,
  FaChevronRight,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import profile from "./asset/cropped.jpg";
import {
  dartSvg,
  flutterSvg,
  graphqlSvg,
  htmlSvg,
  javascriptSvg,
  nextSvg,
  reactSvg,
  tailwindSvg,
} from "./asset/svg";
import styles from "./page.module.css";

const inter = Inter({ subsets: ["greek"] });
const fallbackPortfolioContent = portfolioContentJson as PortfolioContent;

const techIconMap: Record<string, StaticImageData> = {
  react: reactSvg,
  flutter: flutterSvg,
  dart: dartSvg,
  tailwind: tailwindSvg,
  html: htmlSvg,
  javascript: javascriptSvg,
  graphql: graphqlSvg,
  nextjs: nextSvg,
};

const wrapperVariants = {
  initial: {
    clipPath: "polygon(0 0, 0 0, 100% 0, 100% 0)",
    transition: { duration: 0.4 },
  },
  animate: {
    clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
    transition: { duration: 2, staggerChildren: 0.1 },
  },
  exit: {
    clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
    transition: { duration: 0.4 },
  },
};

export default function Home() {
  return (
    <Suspense fallback={<main className={inter.className} />}>
      <HomeContent />
    </Suspense>
  );
}

function HomeContent() {
  const { replace } = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const [portfolioContent, setPortfolioContent] = useState<PortfolioContent>(
    fallbackPortfolioContent,
  );
  const theme = useUiStore((state) => state.theme);
  const isDetailOpen = useUiStore((state) => state.isDetailOpen);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const closeDetail = useUiStore((state) => state.closeDetail);
  const setDetailOpen = useUiStore((state) => state.setDetailOpen);

  useEffect(() => {
    setDetailOpen(search.get("detail") === "true");
  }, [search, setDetailOpen]);

  useEffect(() => {
    let isMounted = true;

    const loadPortfolioContent = async () => {
      try {
        const response = await fetch("/api/portfolio", { cache: "no-store" });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as PortfolioContent;

        if (isMounted) {
          setPortfolioContent(data);
        }
      } catch {
        // Keep rendering fallback content until MongoDB is configured.
      }
    };

    void loadPortfolioContent();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <main className={inter.className} data-theme={theme}>
      {isDetailOpen && (
        <div className="fixed top-0 z-10 visible bg-transparent sm:invisible">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full text-primary"
            onClick={() => {
              closeDetail();
              replace(pathname, { scroll: false });
            }}
          >
            <FaArrowLeft className="text-lg" />
          </button>
        </div>
      )}
      <div className="fixed z-50 items-center bottom-3 right-5 sm:top-10">
        <label className="w-10 h-10 bg-gray-400 rounded-full swap swap-rotate text-primary">
          <input type="checkbox" onClick={toggleTheme} />
          <FaSun className="w-5 h-5 swap-off" />
          <FaMoon className="w-5 h-5 swap-on" />
        </label>
      </div>
      <div className="flex flex-col bg-neutral md:flex-row">
        <div className={styles.colorBlock} />
        <AnimatePresence>
          {!isDetailOpen && (
            <motion.div
              className={styles.photo}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2 }}
            >
              <Image
                alt="profile"
                src={profile}
                sizes="100vw"
                fill
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="col-span-3 col-start-2">
            {!isDetailOpen ? (
              <MainContent content={portfolioContent} />
            ) : (
              <DetailResume content={portfolioContent} />
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

const MainContent = ({ content }: { content: PortfolioContent }) => {
  const { push } = useRouter();
  const pathname = usePathname();
  const openDetail = useUiStore((state) => state.openDetail);

  return (
    <motion.div
      variants={wrapperVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="flex flex-col justify-center h-screen ml-10 leading-loose text-primary"
    >
      <section className="mt-8">
        <p className="text-lg">{content.hero.greeting}</p>
        <h1 className="text-4xl font-medium">{content.hero.name}</h1>
        <h1 className="text-3xl">
          <TextHighlight>{content.hero.primaryRole}</TextHighlight> and{" "}
          <TextHighlight>{content.hero.secondaryRole}</TextHighlight>
        </h1>
        <p className="w-1/2 pt-8">{content.hero.summary}</p>
      </section>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="flex items-center gap-2 px-4 py-2 my-6 font-medium w-fit text-primary"
        onClick={() => {
          openDetail();
          push(`${pathname}?detail=true`);
        }}
      >
        <span>MORE ABOUT ME</span>
        <div>
          <FaChevronRight className="absolute animate-ping" />
          <FaChevronRight />
        </div>
      </motion.button>
    </motion.div>
  );
};

const DetailResume = ({ content }: { content: PortfolioContent }) => {
  const { replace } = useRouter();
  const pathname = usePathname();
  const closeDetail = useUiStore((state) => state.closeDetail);
  const age = useMemo(() => {
    const birthDate = new Date(content.personalInfo.birthDate);
    const today = new Date();
    let currentAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      currentAge--;
    }

    return currentAge;
  }, [content.personalInfo.birthDate]);
  const experiences = useMemo(() => [...content.experiences].reverse(), [content.experiences]);
  const experienceYears = useMemo(() => {
    const currentYear = new Date().getFullYear();

    return currentYear - content.stats.experienceStartYear;
  }, [content.stats.experienceStartYear]);
  console.log("experiences", experiences);
  return (
    <motion.div
      variants={wrapperVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="py-10 pr-0 sm:pr-20"
    >
      <div className="flex flex-col pt-50">
        <div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center invisible px-4 py-2 ml-4 font-medium text-primary sm:visible"
            onClick={() => {
              closeDetail();
              replace(pathname, { scroll: false });
            }}
          >
            <FaChevronLeft />
            BACK
          </motion.button>
        </div>
        <div className="flex flex-col items-center">
          <h1 className="mt-2 font-extrabold tracking-widest text-7xl text-primary opacity-20 sm:text-8xl">
            RESUME
          </h1>
          <h1 className="relative text-5xl font-extrabold -top-8 text-primary sm:text-6xl">
            ABOUT <TitlePulse title="ME" />
          </h1>
        </div>
        <div className="mt-20 grid grid-cols-1 gap-8 px-8 font-medium leading-[3] xl:grid-cols-2">
          <div className="text-primary">
            <p className="text-3xl font-bold tracking-widest">
              PERSONAL <TitlePulse title="INFO" />
            </p>
            <div className="grid grid-cols-1 mt-4 md:grid-cols-2 md:gap-4">
              <div>
                <p>
                  <span className="text-gray-400">Full Name:</span>{" "}
                  {content.personalInfo.fullName}
                </p>
                <p>
                  <span className="text-gray-400">Age:</span> {age} years old
                </p>
                <p>
                  <span className="text-gray-400">Phone:</span>{" "}
                  {content.personalInfo.phone}
                </p>
                <p>
                  <span className="text-gray-400">Email:</span>{" "}
                  {content.personalInfo.email}
                </p>
              </div>
              <div>
                <p>
                  <span className="text-gray-400">Nationality:</span>{" "}
                  {content.personalInfo.nationality}
                </p>
                <p>
                  <span className="text-gray-400">Address:</span>{" "}
                  {content.personalInfo.address}
                </p>
                <p>
                  <span className="text-gray-400">Language:</span>{" "}
                  {content.personalInfo.languages.join(", ")}
                </p>
              </div>
            </div>
            <div className="flex flex-col my-20 text-primary">
              <div className="flex">
                <p className="text-3xl font-bold tracking-wider">
                  TECH <TitlePulse title="STACK" />
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-8 mt-10 sm:gap-20">
                {content.techStack.map((tech) => {
                  const icon = techIconMap[tech.key];

                  if (!icon) {
                    return null;
                  }

                  return (
                    <TechIcon key={tech.key} icon={icon} dataTip={tech.label} />
                  );
                })}
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="flex flex-col gap-4">
              <ExperienceBoxComponent
                num={experienceYears}
                label="Years of Experience"
              />
              <ExperienceBoxComponent
                num={content.stats.projectsCompleted}
                label="Projects Completed"
              />
            </div>
            <div className="flex flex-col gap-4">
              <ExperienceBoxComponent
                num={content.stats.happyCustomers}
                label="Happy Customer"
              />
              {content.stats?.coursesCompleted && (
                <ExperienceBoxComponent
                  num={content.stats.coursesCompleted}
                  label="Course Completed"
                />
              )}
            </div>
          </div>
        </div>
      </div>
      <Divider />
      <div className="flex flex-col px-8 text-primary">
        <div className="flex justify-center">
          <p className="text-3xl font-bold tracking-wider">
            EXPERIENCE & <TitlePulse title="EDUCATION" />
          </p>
        </div>
        <div className="grid w-full grid-cols-1 gap-10 mt-20 md:w-1/2">
          {experiences.map((experience, index) => (
            <EducationExperienceComponent
              key={index}
              duration={experience.duration}
              role={experience.role}
              company={experience.company}
              description={experience.description}
            />
          ))}
        </div>
      </div>
      <Divider />
      <div className="flex flex-col px-8 text-primary">
        <div className="flex justify-center">
          <p className="text-3xl font-bold tracking-wider">
            PROJECT <TitlePulse title="PORTOFOLIO" />
          </p>
        </div>
        <ul className="flex flex-col items-start gap-4 px-10 my-10 text-secondary">
          {content.projects.map((project) => (
            <Portfolio
              key={project.label}
              open={project.open}
              label={project.label}
              href={project.href}
              type={project.type}
            />
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Portfolio = ({
  open = false,
  datatip = "click me",
  label,
  href,
  type,
}: {
  open?: boolean;
  datatip?: string;
  label: string;
  href: string;
  type: PortfolioProject["type"];
}) => {
  return (
    <li
      className={`tooltip tooltip-right ${open ? "tooltip-open" : ""}`}
      data-tip={datatip}
    >
      {type === "internal" ? (
        <Link href={href}>{label}</Link>
      ) : (
        <a href={href} rel="noreferrer" target="_blank">
          {label}
        </a>
      )}
    </li>
  );
};

const EducationExperienceComponent = ({
  duration,
  role,
  company,
  description,
}: PortfolioExperience) => (
  <div className="flex gap-6">
    <div className="relative animate-pulse">
      <div className="w-6 h-6 rounded-full bg-secondary" />
      <div className="absolute left-[0.60rem] top-1 h-4/5 w-1 bg-gradient-to-b from-secondary" />
    </div>
    <div className="flex flex-col gap-4 my-2">
      <div className="px-2 rounded-full w-fit bg-primary-content text-primary">
        {duration}
      </div>
      <div>
        <span className="font-bold">{role}</span>
        {company ? (
          <>
            {" "}
            - <span className="text-secondary">{company}</span>
          </>
        ) : null}
      </div>
      <p>{description}</p>
    </div>
  </div>
);

const ExperienceBoxComponent = ({
  num,
  label,
}: {
  num: number;
  label: string;
}) => (
  <div className="max-w-xs px-12 py-8 mt-4 border border-gray-700 rounded-lg text-primary">
    <p className="text-6xl font-bold text-secondary">
      {num} <sup className="text-5xl font-medium">+</sup>
    </p>
    <div className="grid grid-cols-3 gap-6">
      <div className="py-4">
        <div className="border-t border-primary" />
      </div>
      <p className="col-span-2 text-lg font-normal">{label}</p>
    </div>
  </div>
);

const TechIcon = ({
  icon,
  dataTip,
}: {
  icon: StaticImageData;
  dataTip: string;
}) => (
  <div className="lg:tooltip sm:tooltip-open" data-tip={dataTip}>
    <Image src={icon} alt={`${dataTip}-svg`} height={30} width={30} />
    <div className="visible badge sm:hidden">{dataTip}</div>
  </div>
);

const TitlePulse = ({ title }: { title: string }) => (
  <span className="animate-pulse text-secondary">{title}</span>
);

const Divider = () => (
  <div className="flex justify-center my-20">
    <div className="w-1/4 h-1 border-t opacity-25 border-primary" />
  </div>
);
