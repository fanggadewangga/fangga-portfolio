import { projectExperiences } from "@/data/Experiences";
import React, { useState, useEffect } from "react";
import HighlightProjectItem from "./HighlightProjectItem";
import ProjectItem from "./ProjectItem";
import ProjectDetail from "./ProjectDetail";
import type { Project } from "@/types";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

const Project = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true });

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const handleOutsideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.body.classList.remove("modal-open");
    };
  }, [isModalOpen]);

  const slideInFromLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0 },
  };

  const slideInFromRight = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="w-full min-h-screen bg-primary" ref={ref}>
      <div className="w-full h-full flex flex-col bg-darkslateblue rounded-t-[40px] md:rounded-t-[48px] justify-center py-16 px-6 lg:p-20">
        <h1 className="text-[48px] text-center text-white">
          <span className="font-extrabold">AWESOME </span> PROJECTS
        </h1>
        <div className="w-full flex flex-col lg:px-20 gap-y-24 lg:gap-y-36 mt-32">
          {projectExperiences.slice(0, 3).map((project, index) => {
            const number = index + 1;
            const isOdd = number % 2 !== 0;
            return (
              <motion.div
                key={index}
                initial="hidden"
                animate={inView ? "visible" : "hidden"}
                variants={isOdd ? slideInFromLeft : slideInFromRight}
                transition={{ duration: 0.8 }}>
                <HighlightProjectItem
                  project={project}
                  index={number.toString()}
                />
              </motion.div>
            );
          })}
        </div>
        <div className="py-16 xl:py-32 xl:px-20">
          <div className="flex flex-col bg-[#091427] bg-opacity-[0.18] backdrop-blur-lg rounded-2xl mt-24 py-16 md:px-12">
            <h1 className="text-3xl md:text-5xl text-center text-white">
              ANOTHER <span className="font-extrabold"> PROJECTS</span>
            </h1>
            <div className="w-full h-fit grid grid-cols-2 xl:grid-cols-3 place-items-center gap-y-3 mt-12 md:mt-24">
              {projectExperiences.slice(3, 6).map((project, index) => {
                return (
                  <ProjectItem
                    key={index}
                    project={project}
                    onClick={() => handleProjectClick(project)}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-75 grid place-items-center z-[100]"
            onClick={handleOutsideClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}>
            <motion.div
              className="h-fit w-fit p-6 rounded-lg shadow-lg flex items-center justify-center"
              onClick={handleOutsideClick}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}>
              <ProjectDetail project={selectedProject} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Project;