export type PortfolioTech = {
  key: string;
  label: string;
};

export type PortfolioExperience = {
  duration: string;
  role: string;
  company: string;
  description: string;
};

export type PortfolioProject = {
  label: string;
  href: string;
  type: "internal" | "external";
  open?: boolean;
};

export type PortfolioContent = {
  slug: string;
  hero: {
    greeting: string;
    name: string;
    primaryRole: string;
    secondaryRole: string;
    summary: string;
  };
  personalInfo: {
    fullName: string;
    birthDate: string;
    phone: string;
    email: string;
    nationality: string;
    address: string;
    languages: string[];
  };
  stats: {
    experienceStartYear: number;
    projectsCompleted: number;
    happyCustomers: number;
    coursesCompleted: number;
  };
  techStack: PortfolioTech[];
  experiences: PortfolioExperience[];
  projects: PortfolioProject[];
  updatedAt?: string;
};