import { Experience } from "@/types";

export const experiences: Experience[] = [
    { 
        role: 'Android Developer',
        projectUrl: 'https://play.google.com/store/apps/details?id=com.littlebrainboosters.dopalearn&hl=id',
        companyName: 'Little Brain Boosters',
        description: 'Contributed to the development of Dopalearn, an innovative learning application that replaces traditional advertising systems. Implemented key features of the app and integrated in-app purchases using Google Play Billing. Actively participated in bug fixing to ensure a smooth and high-quality user experience.',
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
        description: 'Contributed to developing an internal company project using Flutter and Kotlin. Collaborated with a team of 3 developers to implement Work Manager, notifications, Firebase, and app deep linking. Translated designs and wireframes into high-quality code, ensuring optimal performance, quality, and responsiveness of the application.',
        start: 'February 2023',
        end: 'June 2024',
        companyLogo: '/assets/images/otak-kanan.png',
        stacks: [
            'Kotlin',
            'Dart',
            'Jetpack Compose',
            'Flutter',
            'Firebase',
        ]
    },
]