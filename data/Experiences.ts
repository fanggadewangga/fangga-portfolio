import { Experience } from "@/types";

export const experiences: Experience[] = [
    { 
        role: 'Android Developer',
        projectUrl: 'https://www.dopalearn.com/',
        companyName: 'Little Brain Boosters',
        description: 'Contributed to the development of Dopalearn, an innovative learning application that replaces traditional advertising systems.',
        start: 'August 2023',
        end: 'July 2024',
        companyLogo: '/assets/images/lbb.png',
        stacks: [
            'Kotlin',
            'Firebase',
            'Google Play Billing'
        ]
    },
    { 
        role: 'Mobile Developer',
        projectUrl: 'https://otakkanan.co.id/',
        companyName: 'PT Otak Kanan',
        description: 'Contributed to developing an internal company project using Flutter and Kotlin. Collaborated with a team of 3 developers to develop the key features.',
        start: 'February 2023',
        end: 'June 2024',
        companyLogo: '/assets/images/otak-kanan.png',
        stacks: [
            'Kotlin',
            'Dart',
            'Flutter',
            'Firebase',
        ]
    },
]

