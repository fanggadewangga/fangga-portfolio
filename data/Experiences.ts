import { Experience, Project, ProjectType } from "@/types";

export const workExperiences: Experience[] = [
    { 
        role: 'Mobile Developer',
        projectUrl: 'https://play.google.com/store/apps/details?id=id.co.bri.biz.app.token&hl=id',
        companyName: 'Bank Rakyat Indonesia',
        description: [
            "Developed and maintained the QLola Mobile application, specifically the Mobile Approval features.",
            "Implemented Time-Based One-Time Password (TOTP) mechanisms for secure authentication.",
            "Contributed to mobile application development across Android (Kotlin), Flutter, and iOS (Swift) platforms.",
            "Collaborated with backend engineers and QA teams to ensure smooth API integration and feature validation.",
            "Performed debugging and issue resolution in both dev and production to improve application stability.",
            "Applied clean code principles and actively proposed improvements to enhance development efficiency.",
            "Managed the application release process for both iOS and Android platforms."
        ],
        start: 'August 2025',
        end: 'Now',
        companyLogo: '/assets/images/bri.svg',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
            {
                name: 'Flutter',
                icon: '/assets/icons/flutter.svg'
            },
            {
                name: 'Swift',
                icon: '/assets/icons/swift.svg'
            },
        ]
    },
    { 
        role: 'Android Developer',
        projectUrl: 'https://play.google.com/store/apps/details?id=jp.co.cac.kachimen&hl=id',
        companyName: 'Fata Organa Solusi',
        description: [
            "Developed and maintained 'Kachimen', a robust and user-friendly mobile application live in the Japanese market.",
            "Translated product requirements and high-fidelity designs into scalable and efficient features using Kotlin.",
            "Identified, debugged, and resolved technical issues in development and production environments to ensure app stability and high-quality releases.",
            "Collaborated with a cross-functional team to deliver stable and high-quality mobile solutions."
        ],
        start: 'June 2025',
        end: 'Now',
        companyLogo: '/assets/images/fos.png',
        stacks: [
            {
                name: 'Kotlin',
                icon: '/assets/icons/kotlin.svg'
            },
        ]
    },
    { 
        role: 'Android Developer',
        projectUrl: 'https://www.linkedin.com/company/stealth-startup-community/',
        companyName: 'Stealth',
        description: [
            "Contributed to the development of a dating application targeted at the Russian market within a multinational team of developers from India, Egypt, and Russia.",
            "Developed core application features and backend integrations using Kotlin, ensuring precise translation of design specifications into clean code.",
            "Utilized English as the primary communication language for meetings and collaboration, delivering scalable mobile solutions in a diverse environment."
        ],
        start: 'March 2025',
        end: 'May 2025',
        companyLogo: '/assets/images/stealth.png',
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
        role: 'Android Developer',
        projectUrl: 'https://www.dopalearn.com/',
        companyName: 'Little Brain Boosters',
        description: [
            "Developed the 'Dopalearn' product in a global collaborative environment.",
            "Translated designs and wireframes into high-quality Kotlin code, ensuring optimal performance and responsiveness of the application."
        ],
        start: 'August 2023',
        end: 'December 2024',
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
        description: [
            "Contributed to developing internal company projects using Flutter and Kotlin.",
            "Implemented WorkManager, notifications, Firebase, and app deep linking.",
            "Translated designs into high-quality code and ensured application responsiveness."
        ],
        start: 'February 2024',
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

