import React from "react";
import Stacks from "./Stacks";

type Props = {};

function About({}: Props) {
  return (
    <section className="w-full h-fit flex flex-col gap-y-3 items-start py-20 px-32">
      <div className="flex justify-center items-center w-full">
        <h1 className="section-title">About Me</h1>
      </div>
      <h2 className="text-start text-3xl text-yellow-500 mt-16 mb-3">
        A bit about me
      </h2>
      <div className="w-full pr-40">
        <p className="about-desc">
          Hello! I&apos;m Fa&apos;iq Arya Dewangga, a passionate and dedicated
          <strong className="text-yellow-500 font-extrabold">
            {" "}
            Mobile Developer{" "}
          </strong>
          with a knack for creating sleek and functional mobile applications 📱.
          I am originally from Lamongan, Indonesia, and I hold a degree in
          Computer Science from University of Brawijaya. My educational
          background has provided me with a strong foundation in software
          development and fueled my passion for technology.
        </p>
        <p className="about-desc mt-6">
          With experience in both{" "}
          <strong className="text-yellow-500 font-extrabold">Android</strong>{" "}
          and{" "}
          <strong className="text-yellow-500 font-extrabold">Flutter</strong>, I
          specialize in building cross-platform solutions that deliver seamless
          user experiences 🚀. I love diving into new technologies and am
          constantly exploring the latest trends in mobile development. From
          tackling complex technical challenges to crafting intuitive user
          interfaces, I am committed to pushing the boundaries of what&apos;s
          possible. 💡✨
        </p>
        <p className="about-desc mt-6">
          You can find me immersed in expanding my skill set through various
          certifications and honing my abilities by participating in competitive
          events. I&apos;m always eager to connect with like-minded
          professionals and explore exciting opportunities for collaboration. If
          you&apos;re working on a project or interested in discussing the
          latest tech trends, feel free to reach out. Let&apos;s collaborate and
          create something outstanding together! 🤝🚀
        </p>
      </div>
      <div className="component-section">
        <Stacks/>
      </div>
      <div className="w-full mt-24 border-t-2 border-yellow-500"></div>
    </section>
  );
}

export default About;
