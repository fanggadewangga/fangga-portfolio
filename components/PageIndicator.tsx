import React from "react";

interface PageIndicatorProps {
  active: string;
  setActive: (section: string) => void;
}

const PageIndicator: React.FC<PageIndicatorProps> = ({ active, setActive }) => {
  const sections = ["home", "about", "experiences", "contact"];

  const handleClick = (section: string) => {
    setActive(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const isPrimary = active === "about" || active === "contact";

  return (
    <div className="hidden lg:flex fixed bottom-[20%] transform -translate-y-1/4 right-10 flex-col items-center space-y-5 z-50">
      {sections.map((section) => (
        <div
          key={section}
          className={`cursor-pointer transition-all duration-200 ${
            active === section
              ? `w-5 h-5 bg-transparent border-[1.5px] ${
                  isPrimary ? "border-primary" : "border-secondary"
                } transform rotate-0`
              : `w-3 h-3 ${
                  isPrimary ? "bg-primary" : "bg-secondary"
                } transform rotate-45`
          }`}
          onClick={() => handleClick(section)}></div>
      ))}
    </div>
  );
};

export default PageIndicator;
