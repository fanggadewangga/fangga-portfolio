export interface Technology {
    name: string;
    icon: string;
}

export interface Experience {
    role: string;
    projectUrl?: string;
    companyName: string;
    description: string;
    start: string;
    end: string;
    companyLogo: string;
    stacks: Technology[];
    attachments?: string[];
}

export interface Project {
    title: string;
    description: string;
    thumbnailUrl: string;
    githubUrl?: string;
    playstoreUrl?: string;
    webUrl?: string;
    stacks: Technology[];
}