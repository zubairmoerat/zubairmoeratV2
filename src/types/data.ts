export interface Experience {
    id: number;
    place: string;
    year: string;
    description: string;
    title: string;
    companyURL: string; 
    tech: string[];
}

export interface Skill {
    id: number;
    skill: string;
}

export interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    github: string;
    link: string;
    image: string;
    featured: boolean;
}

export interface Badge {
    id: number;
    cert: string;
    image: string;
}

export interface PortfolioData {
    experience: Experience[]
    skills: Skill[]
    projects: Project[]
    badges: Badge[]
}