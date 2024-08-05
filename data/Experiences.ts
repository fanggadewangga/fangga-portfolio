import { Experience, Project, ProjectType } from "@/types";

export const workExperiences: Experience[] = [
    { 
        role: 'Android Developer',
        projectUrl: 'https://www.dopalearn.com/',
        companyName: 'Little Brain Boosters',
        description: 'Contributed to the development of Dopalearn, an innovative learning application that replaces traditional advertising systems. The application aims to provide a seamless and engaging learning experience for users by integrating educational content with interactive features.',
        start: 'August 2023',
        end: 'July 2024',
        companyLogo: '/assets/images/lbb.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
        ]
    },
    { 
        role: 'Mobile Developer',
        projectUrl: 'https://otakkanan.co.id/',
        companyName: 'PT Otak Kanan',
        description: 'Contributed to developing an internal company project using Flutter and Kotlin. Collaborated with a team of 3 developers to develop the key features, ensuring the project met the company\'s standards and requirements. The project involved creating a robust and scalable mobile application with a focus on user experience.',
        start: 'February 2023',
        end: 'June 2024',
        companyLogo: '/assets/images/otak-kanan.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Jetpack Compose',
                icon: '/assets/icons/jetpack-compose.png'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
            {
                name: 'Dart',
                icon: '/assets/icons/dart.svg'
            },
            {
                name: 'Flutter',
                icon: '/assets/icons/flutter.svg'
            },
        ]
    },
]

export const projectExperiences: Project[] = [
    {
        title: 'Favorite Gadget',
        description: 'Favorite Gadget is a web-based catalog designed to showcase and facilitate the sale of pre-owned smartphones. The platform provides a user-friendly interface for customers to explore and purchase high-quality used phones. Key features include advanced search filters, detailed product descriptions, and secure payment options. The project utilizes NextJs for server-side rendering, Tailwind for styling, and MongoDB for data storage, ensuring a seamless and efficient user experience.',
        githubUrl: 'https://github.com/fanggadewangga/favorite-gadget',
        thumbnailUrl: '/assets/images/favorite-gadget.png',
        stacks: [
            {
                name: 'NextJs',
                icon: '/assets/icons/nextjswhite.svg'
            },
            {
                name: 'Tailwind',
                icon: '/assets/icons/tailwind.svg'
            },
            {
                name: 'Typescript',
                icon: '/assets/icons/typescript.png'
            },
            {
                name: 'HTML',
                icon: '/assets/icons/html.svg'
            },
            {
                name: 'MongoDB',
                icon: '/assets/icons/mongodb.png'
            },
        ],
        type: ProjectType.Web
    },
    {
        title: 'Stuntion: Stunting Prevention',
        description: 'Stuntion is an Android-based application that focuses on the prevention, treatment, and education of stunting issues to achieve Sustainable Development Goals (SDGs) point 3 and 4. The app provides educational resources, tracking tools, and community support to help parents and caregivers monitor and improve child nutrition. Developed using Kotlin and Jetpack Compose, the app integrates with Firebase for real-time data synchronization and Ktor for backend services, ensuring a robust and scalable solution.',
        githubUrl: 'https://github.com/fanggadewangga/Stuntion',
        thumbnailUrl: '/assets/images/stuntion.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Jetpack Compose',
                icon: '/assets/icons/jetpack-compose.png'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
            {
                name: 'Ktor',
                icon: '/assets/icons/ktor.svg'
            },
            {
                name: 'PostgreSQL',
                icon: '/assets/icons/postgresql.png'
            },
        ],
        type: ProjectType.MobileApp
    },
    {
        title: 'Tangkis: Tangani Kekerasan Seksual',
        description: 'Tangkis: Tangani Kekerasan Seksual is a mental health mobile application that focuses on the prevention, treatment, and reporting of cases of sexual harassment. The app offers resources for victims, including emergency contacts, reporting tools, and educational content on mental health and legal rights. Built with Kotlin and Jetpack Compose, Tangkis leverages Firebase for data storage and Google Maps for location-based services, providing a comprehensive support system for users.',
        githubUrl: 'https://github.com/fanggadewangga/Tangkis',
        thumbnailUrl: '/assets/images/tangkis.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Jetpack Compose',
                icon: '/assets/icons/jetpack-compose.png'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
            {
                name: 'Ktor',
                icon: '/assets/icons/ktor.svg'
            },
            {
                name: 'PostgreSQL',
                icon: '/assets/icons/postgresql.png'
            },
            {
                name: 'Google Maps',
                icon: '/assets/icons/gmaps.png'
            },
        ],
        type: ProjectType.MobileApp
    },
    {
        title: 'E-Wak',
        description: 'E-Wak is an innovative educational application designed to equip and empower individuals working in the fisheries sector. The app provides comprehensive education to enhance skills in this industry, including modules on sustainable practices, safety protocols, and market trends. Developed using Flutter and Dart, E-Wak integrates with Firebase for backend services and Google Maps for location-based features, ensuring a user-friendly and informative experience.',
        githubUrl: 'https://github.com/fanggadewangga/E-Wak',
        thumbnailUrl: '/assets/images/e-wak.png',
        stacks: [
            {
                name: 'Dart',
                icon: '/assets/icons/dart.svg'
            },
            {
                name: 'Flutter',
                icon: '/assets/icons/flutter.svg'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
            {
                name: 'Google Maps',
                icon: '/assets/icons/gmaps.png'
            },
        ],
        type: ProjectType.MobileApp
    },
    {
        title: 'Bank Sampah Delima',
        description: 'The Delima Waste Bank App is an innovative solution for residents of RW 5, Dinoyo District, Malang City, to manage waste more efficiently and sustainably. The app allows users to track their waste contributions, earn rewards, and access educational resources on waste management. Built with Kotlin and Jetpack Compose, the app integrates with Firebase for real-time data management, providing a seamless and engaging user experience.',
        githubUrl: 'https://github.com/fahmigutawan/Jetpack-BankSampahRW5',
        thumbnailUrl: '/assets/images/delima.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Jetpack Compose',
                icon: '/assets/icons/jetpack-compose.png'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
        ],
        type: ProjectType.MobileApp
    },
    {
        title: 'Kapas: Kerja Lepas',
        description: 'KAPAS: Kerja Lepas is an Android-based mobile application designed to simplify the search for daily work by providing quick and easy access for workers to find suitable job opportunities. The app features job listings, application tracking, and employer reviews, helping users find and secure employment efficiently. Developed using Kotlin and Jetpack Compose, KAPAS integrates with Firebase for data storage and Google Maps for location-based job searches, ensuring a comprehensive and user-friendly experience.',
        githubUrl: 'https://github.com/fanggadewangga/Tangkis',
        thumbnailUrl: '/assets/images/kapas.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Jetpack Compose',
                icon: '/assets/icons/jetpack-compose.png'
            },
            {
                name: 'Firebase',
                icon: '/assets/icons/firebase.png'
            },
            {
                name: 'Ktor',
                icon: '/assets/icons/ktor.svg'
            },
            {
                name: 'PostgreSQL',
                icon: '/assets/icons/postgresql.png'
            },
            {
                name: 'Google Maps',
                icon: '/assets/icons/gmaps.png'
            },
        ],
        type: ProjectType.MobileApp
    },
]

