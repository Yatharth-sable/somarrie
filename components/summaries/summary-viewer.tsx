"use client";

import { useState } from "react";
import { Card } from "../ui/card";
import { NavigationControls } from "./navigation-control";
import ProgressBar from "./progress-bar";
import { parseSection } from "@/utils/summary-helpers";
import ContentSection from "./content-section";

const SectionTitle = ({ title }: { title: string }) => {
  return (
    <div className="flex flex-col gap-2 mb-6 sticky top-0 pt-2 pb-4 bg-background/80 backdrop-blur-xs z-10  ">
      <h2 className="text-3xl lg:text-4xl font-bold text-center flex items-center justify-center gap-2 "></h2>
      {title}
    </div>
  );
};

export default function SummaryViewer({ summary }: { summary: string }) {

  const [currentSection, setCurrentSection] = useState(0);

  const handleNext = () => {
    setCurrentSection((prev) => Math.min(prev + 1, section.length - 1));
  };
  const handlePrevious = () => {
    setCurrentSection((prev) => Math.max(prev - 1, 0));
  };
  const handleSectionelect = (index: number) =>
    setCurrentSection(Math.min(Math.max(index, 0), section.length - 1));
  // parse summary

  const section = summary
    .split("\n#")
    .map((section) => section.trim())
    .filter(Boolean)
    .map(parseSection);

  return (
    <Card
      className="
    relative px-2
    h-[500px] sm:h-[600px] lg:h-[700px]
    w-full xl:w-[500px]
    overflow-hidden
    bg-linear-to-br from-background via-background/95 to-rose-500/5
    backdrop-blur-lg shadow-2xl rounded-3xl
    border border-rose-500/10
  "
    >
      <ProgressBar
        section={section}
        currentSection={currentSection}
      ></ProgressBar>

      <div className="h-full overflow-y-auto scrollbar-hide pt-12 sm:pt-16 pb-20 sm:pb-24">
        <div className="px-4 sm:px-6">
          {/* <SectionTitle
            // title={section[currentSection]?.title || " "}
          ></SectionTitle> */}
          <ContentSection
            title={section[currentSection]?.title || ""}
            points={section[currentSection]?.points || []}
          ></ContentSection>
          {/* <ul>
            {section[currentSection]?.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul> */}
        </div>
      </div>
      <NavigationControls
        currentSection={currentSection}
        totalSections={section.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onSectionSelect={setCurrentSection}
      ></NavigationControls>
    </Card>
  );
}
