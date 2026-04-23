export interface Technology {
    name: string;
    icon: string;
}

export interface Experience {
    role: string;
    projectUrl?: string;
    companyName: string;
    description: string | string[];
    start: string;
    end: string;
    companyLogo: string;
    stacks: Technology[];
    attachments?: string[];
}

export enum ProjectType {
    MobileApp = "MobileApp",
    Web = "Web"
}

export interface Project {
    title: string;
    description: string;
    thumbnailUrl: string;
    githubUrl?: string;
    playstoreUrl?: string;
    webUrl?: string;
    type: ProjectType;
    stacks: Technology[];
}

export interface Achievement {
    title: string;
    description: string;
    imageUrl: string;
    date: string;
    issuedBy: string;
}

export interface Contact {
    contact: string;
    type: "email" | "link";
    icon: string;
    description: string;
}