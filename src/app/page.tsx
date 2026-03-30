"use client";
import { Inter } from "next/font/google";
import styles from "./page.module.css";
import TextHighlight from "@/app/components/textHighlight";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import React, { Suspense } from "react";
import {
  FaMoon,
  FaSun,
  FaHome,
  FaPhone,
  FaUser,
  FaArrowLeft,
  FaChevronRight,
  FaChevronLeft,
} from "react-icons/fa";
import Image, { StaticImageData } from "next/image";

import profile from "./asset/cropped.jpg";
import { experienceList } from "./data";
import {
  reactSvg,
  flutterSvg,
  javascriptSvg,
  htmlSvg,
  graphqlSvg,
  nextSvg,
  tailwindSvg,
  dartSvg,
} from "./asset/svg";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useUiStore } from "@/store/useUiStore";

const inter = Inter({ subsets: ["greek"] });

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
  const theme = useUiStore((state) => state.theme);
  const isDetailOpen = useUiStore((state) => state.isDetailOpen);
  const toggleTheme = useUiStore((state) => state.toggleTheme);
  const closeDetail = useUiStore((state) => state.closeDetail);
  const setDetailOpen = useUiStore((state) => state.setDetailOpen);

  useEffect(() => {
    setDetailOpen(search.get("detail") === "true");
  }, [search, setDetailOpen]);

  return (
    <main className={inter.className} data-theme={theme}>
      {isDetailOpen && (
        <div className="fixed top-0 z-10 visible bg-transparent sm:invisible">
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full text-primary "
            onClick={() => {
              closeDetail();
              replace(pathname, { scroll: false });
            }}
          >
            <FaArrowLeft className="text-lg" />
          </button>
        </div>
      )}
      <div className="fixed z-50 items-center sm:top-10 bottom-3 right-5">
        <label className="w-10 h-10 bg-gray-400 rounded-full swap swap-rotate text-primary">
          <input type="checkbox" onClick={toggleTheme} />
          <FaSun className="w-5 h-5 swap-off" />
          <FaMoon className="w-5 h-5 swap-on" />
        </label>
      </div>
      <div className="flex flex-col md:flex-row bg-neutral">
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
                style={{
                  objectFit: "cover",
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="grid grid-cols-1 md:grid-cols-3 ">
          <AnimatePresence initial={false}></AnimatePresence>
          <div className="col-span-3 col-start-2">
            {!isDetailOpen ? <MainContent /> : <DetailResume />}
          </div>
        </div>
      </div>
    </main>
  );
}

const FloatingMenu = ({ title }: any) => {
  const [display, setDisplay] = useState("ABOUT");
  const contentCss = getSignatureCss(title);
  const isActive = display == title ? "inactive" : "";
  const Icon = getIcon(title);

  useEffect(() => {
    console.log("isActive", isActive);
  }, [isActive]);

  return (
    <motion.button
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setDisplay(title)}
      transition={{ type: "spring", stiffness: 300, damping: 10 }}
    >
      <div
        className={`flex items-center justify-center h-10 w-10 rounded-full ${isActive} [&.inactive]:bg-red-400 [&.active]:bg-blue-400 bg-red-600 before:absolute before:-left-16 before:opacity-0 before:hover:opacity-60 before:top-2 text-xl text-primary`}
      >
        {Icon}
      </div>
    </motion.button>
  );
};

const getIcon = (title: String) => {
  if (title == "CONTACT") return <FaPhone />;
  if (title == "ABOUT") return <FaUser />;

  return <FaHome />;
};
const getSignatureCss = (title: String) => {
  if (title == "HOME") return "before:content-['HOME']";
  if (title == "ABOUT") return "before:content-['ABOUT']";
  if (title == "CONTACT") return "before:content-['CONTACT']";

  return "before:content-['HOME']";
};
const MainContent = () => {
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
        <p className="text-lg">Hi, </p>
        <h1 className="text-4xl font-medium">
          I&apos;M PASCALIS BANGKIT FINALDI
        </h1>
        <h1 className="text-3xl">
          <TextHighlight>WEB DESIGNER</TextHighlight> and{" "}
          <TextHighlight>MOBILE DEVELOPER</TextHighlight>
        </h1>
        <p className="w-1/2 pt-8">
          I&apos;m Indonesian-based. I am passionate about user experience and
          constantly strive to create intuitive and engaging applications. My
          goal is to continue to develop my skills and work on projects that
          make a positive impact on society. I&apos;m enthusiastic about
          building something exciting and fun using latest technology
        </p>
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

const DetailResume = () => {
  const { replace } = useRouter();
  const pathname = usePathname();
  const closeDetail = useUiStore((state) => state.closeDetail);
  const age = useMemo(() => {
    const birthDate = new Date(1994, 4, 3); // May 3, 1994
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return age;
  }, []);
const experienceYears = useMemo(() => {
  const startYear = 2017;
  const currentYear = new Date().getFullYear();
  return currentYear - startYear;
}, []);

  return (
    <motion.div
      variants={wrapperVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="py-10 pr-0 sm:pr-20"
    >
      <div className="flex flex-col pt-50 ">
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
          <h1 className="mt-2 font-extrabold tracking-widest text-primary text-7xl sm:text-8xl opacity-20">
            RESUME
          </h1>
          <h1 className="relative text-5xl font-extrabold sm:text-6xl text-primary -top-8">
            ABOUT <TitlePulse title="ME" />
          </h1>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 font-medium leading-[3] mt-20 px-8">
          <div className="text-primary">
            <p className="text-3xl font-bold tracking-widest">
              PERSONAL <TitlePulse title="INFO" />
            </p>
            <div className="grid grid-cols-1 mt-4 md:grid-cols-2 md:gap-4">
              <div>
                <p>
                  <span className="text-gray-400">Full Name:</span> Pascalis
                  Bangkit Finaldi
                </p>
                <p>
                  <span className="text-gray-400">Age:</span> {age} years old
                </p>
                <p>
                  <span className="text-gray-400">Phone:</span> +62 82136589943
                </p>
                <p>
                  <span className="text-gray-400">Email:</span>{" "}
                  pascalis.finaldi@gmail.com
                </p>
              </div>
              <div>
                <p>
                  <span className="text-gray-400">Nationality:</span> Indonesian
                </p>
                <p>
                  <span className="text-gray-400">Address:</span> Yogyakarta
                </p>
                <p>
                  <span className="text-gray-400">Language:</span> Bahasa,
                  English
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
                <TechIcon icon={reactSvg} dataTip="react" />
                <TechIcon icon={flutterSvg} dataTip="flutter" />
                <TechIcon icon={dartSvg} dataTip="dart" />
                <TechIcon icon={tailwindSvg} dataTip="tailwind" />
                <TechIcon icon={htmlSvg} dataTip="html" />
                <TechIcon icon={javascriptSvg} dataTip="javascript" />
                <TechIcon icon={graphqlSvg} dataTip="graphql" />
                <TechIcon icon={nextSvg} dataTip="next js" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <div className="flex flex-col gap-4">
              <ExperienceBoxComponent num={experienceYears} label="Years of Experience" />
              <ExperienceBoxComponent num="10" label="Projects Completed" />
            </div>
            <div className="flex flex-col gap-4">
              <ExperienceBoxComponent num="15" label="Happy Customer" />
              <ExperienceBoxComponent num="10" label="Course Completed" />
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
          {experienceList.map((val, index) => (
            <EducationExperienceComponent
              key={index}
              duration={val.duration}
              role={val.role}
              company={val.company}
              description={val.description}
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
        <ul className="flex flex-col items-start gap-4 px-10 my-10 justify-items-start text-secondary">
          <Portfolio
            open
            label="Grahamas | Housing Project"
            link="https://grahamas-bers7my48-bangkits.vercel.app/"
          />
          <Portfolio
            label="SMK Yos Soedarso Sidareja | Schools Web"
            link="https://smkyossoedarsosidareja.sch.id/"
          />
          <Portfolio
            label="Text to Speech | Playground"
            route="page/text-to-speech"
          />
          <Portfolio
            label="Animations | Playground"
            route="page/framer-animations"
          />
        </ul>
      </div>
    </motion.div>
  );
};

const Portfolio = ({
  open = false,
  datatip = "click me",
  label,
  link,
  route,
}: {
  open?: boolean;
  datatip?: string;
  label: string;
  link?: string;
  route?: string;
}) => {
  return (
    <li
      className={`tooltip tooltip-right ${open ? "tooltip-open" : ""}`}
      data-tip={datatip}
    >
      {route ? <Link href={route}>{label}</Link> : <a href={link}>{label}</a>}
    </li>
  );
};

const EducationExperienceComponent = ({
  duration,
  role,
  company,
  description,
}: any) => (
  <div className="flex gap-6">
    <div className="relative animate-pulse">
      <div className="w-6 h-6 rounded-full bg-secondary" />
      <div className="absolute h-4/5 w-1 left-[0.60rem] top-1 bg-gradient-to-b from-secondary" />
    </div>
    <div className="flex flex-col gap-4 my-2">
      <div className="px-2 rounded-full w-fit text-primary bg-primary-content">
        {duration}
      </div>
      <div>
        <span className="font-bold">{role}</span> -{" "}
        <span className="text-secondary">{company}</span>
      </div>
      <p>{description}</p>
    </div>
  </div>
);

const ExperienceBoxComponent = ({ num, label }: any) => (
  <div className="max-w-xs px-12 py-8 mt-4 border border-gray-700 rounded-lg text-primary">
    <p className="text-6xl font-bold text-secondary">
      {num} <sup className="text-5xl font-medium">+</sup>
    </p>
    <div className="grid grid-cols-3 gap-6">
      <div className="py-4 ">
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

const DoughnutPie = ({ value, label }: any) => {
  const persentageCss = getPercentage(value);
  console.log("label", label);
  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`h-36 w-36 rounded-full flex justify-center items-center ${persentageCss}`}
      >
        <div className="absolute flex items-center justify-center w-32 h-32 text-2xl rounded-full bg-neutral">
          {value}%
        </div>
      </div>
      <div className="">{label}</div>
    </div>
  );
};

const TitlePulse = ({ title }: { title: string }) => (
  <span className="text-secondary animate-pulse">{title}</span>
);

const getPercentage = (value: number) => {
  if (value <= 10) {
    return "bg-gradient-[10]";
  }
  if (value > 10 && value <= 20) {
    return "bg-gradient-[20]";
  }
  if (value > 20 && value <= 30) {
    return "bg-gradient-[30]";
  }
  if (value > 30 && value <= 40) {
    return "bg-gradient-[40]";
  }
  if (value > 40 && value <= 50) {
    return "bg-gradient-[50]";
  }
  if (value > 50 && value <= 60) {
    return "bg-gradient-[60]";
  }
  if (value > 60 && value <= 70) {
    return "bg-gradient-[70]";
  }
  if (value > 70 && value <= 80) {
    return "bg-gradient-[80]";
  }
  if (value > 80 && value < 100) {
    return "bg-gradient-[90]";
  }

  return `bg-gradient-[100}]`;
};

const Divider = () => (
  <div className="flex justify-center my-20">
    <div className="w-1/4 h-1 border-t opacity-25 border-primary" />
  </div>
);
