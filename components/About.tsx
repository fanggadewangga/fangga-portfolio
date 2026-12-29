import React from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import ClassNames from "embla-carousel-class-names";
import Autoplay from "embla-carousel-autoplay";
import { technologies } from "@/data/Technologies";
import StackItem from "./StackItem";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

type Props = {};

function About({}: Props) {
  const images = [
    "/assets/images/about2.jpg",
    "/assets/images/about1.jpeg",
    "/assets/images/gscprep2.jpg",
  ];

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    ClassNames(),
    Autoplay({ playOnInit: true, delay: 1500 }),
  ]);

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const slideInFromRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 },
  };

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section className="w-full min-h-screen max-h-fit flex flex-col relative gap-x-8 bg-white rounded-t-[40px] md:rounded-t-[48px] py-40">
      <div className="w-full h-full grid grid-cols-1 lg:grid-cols-[2fr_3fr] place-items-center">
        <div className=" w-full h-full flex items-center justify-center">
          <div className="about-embla">
            <div className="about-embla__viewport" ref={emblaRef}>
              <div className="about-embla__container">
                {images.map((image, index) => (
                  <div
                    className="about-embla__slide embla__class-names"
                    key={index}>
                    <Image
                      className="about-embla__slide__img"
                      src={image}
                      width={300}
                      height={450}
                      alt="Experience images"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <motion.div
          ref={ref}
          className="h-full flex flex-col justify-center gap-y-8 px-8 lg:px-32 mt-24 lg:mt-0"
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={slideInFromRight}
          transition={{ duration: 0.7 }}>
          <h2 className="text-2xl lg:text-[40px] font-semibold text-center lg:text-start">
            FA&apos;IQ ARYA DEWANGGA
          </h2>
          <p className="text-justify">
            I am a results-driven Mobile Developer with a strong focus on building
            high-performance, scalable, and user-centric mobile applications.
            Currently a Mobile Developer at Bank Rakyat Indonesia (BRI), I contribute
            to the QLola Mobile ecosystem, where I handle everything from feature
            development and issue resolution in production to managing releases for
            both Android and iOS.
          </p>
          <p className="text-justify">
            With a solid foundation in Computer Science from the University of
            Brawijaya, I have mastered Android Native (Kotlin/Jetpack Compose),
            cross-platform development with Flutter, and iOS (Swift). I am also
            actively exploring and building with Kotlin Multiplatform (KMP) and
            Compose Multiplatform to deliver unified experiences across platforms.
            My experience ranges from working in multinational teams for
            international projects to leading technical divisions in communities
            like Raion Community and GDSC UB.
          </p>
          <p className="text-justify">
            I am particularly passionate about clean code architecture, developer
            experience, and the intersection of performance and design. I am
            committed to pushing boundaries and delivering seamless experiences
            that provide real value to users worldwide.
          </p>
          <a
            href="https://drive.google.com/file/d/1cLQIT60i8sb0swiFM_nfccPvQbuZt-6c/view?usp=sharing"
            className="w-fit flex items-center px-4 py-3 bg-white border-2 border-primary rounded-lg">
            <div className="w-full h-full flex flex-row gap-x-4 items-center justify-between">
              <p className="text-xs md:text-sm font-bold text-primary">
                Download My Resume
              </p>
              <Image
                src="/assets/icons/download.svg"
                alt="download"
                width={20}
                height={20}
                className="hover:filter-white"
              />
            </div>
          </a>
        </motion.div>
      </div>
      <h1
        id="tech-stacks"
        className="text-[48px] text-center mt-24 md:mt-[240px]">
        <span className="font-extrabold">TECH </span> STACKS
      </h1>
      <div className="w-full h-fit px-4 mt-12 md:px-0 md:mt-[60px]">
        <div className="w-full grid place-items-center grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-y-12 md:gap-y-[48px] md:px-12">
          {technologies.map((tech) => (
            <StackItem key={tech.name} {...tech} />
          ))}
        </div>
      </div>
      <Image
        src="/assets/icons/curly-left.svg"
        alt="Curly left"
        width={120}
        height={100}
        className="absolute top-16 left-0 w-20 h-16 sm:w-24 sm:h-20 md:w-30 md:h-25"
      />
      <Image
        src="/assets/icons/curly-right-gradient.svg"
        alt="Curly right"
        width={120}
        height={100}
        className="absolute top-1/3 md:top-1/3 translate-y-10 right-0 w-20 h-16 sm:w-24 sm:h-20 md:w-30 md:h-25"
      />
    </section>
  );
}

export default About;
