"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { PropertyCollageImage, getProjectImageSlot } from "@/components/ui/PropertyCollageImage";
import { HorizontalScrollRow, ScrollItem } from "@/components/ui/HorizontalScrollRow";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Tab = "ongoing" | "completed" | "upcoming";

const tabs: { key: Tab; label: string; shortLabel: string }[] = [
  { key: "ongoing", label: "Ongoing", shortLabel: "Ongoing" },
  { key: "completed", label: "Completed", shortLabel: "Done" },
  { key: "upcoming", label: "Upcoming", shortLabel: "Soon" },
];

function ProjectCard({
  project,
  activeTab,
  compact = false,
}: {
  project: (typeof projects.ongoing)[0];
  activeTab: Tab;
  compact?: boolean;
}) {
  return (
    <article className={cn("card-interactive group h-full flex flex-col", compact && "text-sm")}>
      <div className="overflow-hidden">
        <PropertyCollageImage
          slot={getProjectImageSlot(project.name)}
          alt={project.name}
          aspectClass={compact ? "aspect-[4/3]" : "aspect-video"}
          className="rounded-none property-card-media"
        />
      </div>
      <div className={cn("flex flex-col flex-1", compact ? "p-3" : "p-4 sm:p-5")}>
        <h3
          className={cn(
            "font-heading font-semibold text-text line-clamp-2",
            compact ? "text-sm mb-1.5" : "text-lg sm:text-xl mb-2"
          )}
        >
          {project.name}
        </h3>
        <p className={cn("text-text-muted", compact ? "text-[11px] mb-2" : "text-sm mb-4")}>
          {project.location}
        </p>

        {activeTab !== "upcoming" && (
          <div className={compact ? "mb-2" : "mb-4"}>
            <div className="flex justify-between text-xs mb-1 text-text-muted">
              <span>Progress</span>
              <span className="font-semibold text-text">{project.progress}%</span>
            </div>
            <div className="h-1.5 bg-border rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        )}

        <p className={cn("text-text-muted mt-auto", compact ? "text-[11px] mb-2.5" : "text-sm mb-4")}>
          {activeTab === "completed" ? "Completed" : activeTab === "upcoming" ? "Expected" : "Est. completion"}
          : {project.completionDate}
        </p>

        <Button
          variant="outline"
          size="sm"
          className={cn("w-full mt-auto", compact && "text-xs py-2 min-h-0 h-8")}
        >
          View project
        </Button>
      </div>
    </article>
  );
}

export function PropertyDevelopments() {
  const [activeTab, setActiveTab] = useState<Tab>("ongoing");
  const currentProjects = projects[activeTab];

  return (
    <section id="developments" className="home-section-padding bg-white scroll-mt-20">
      <div className="section-container">
        <SectionHeader
          label="Projects"
          title="What we are building"
          subtitle="Current and completed work across our Kasoa and Budumburam sites."
          align="center"
        />

        <div className="mobile-scroll-tabs mb-5 md:mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                "tab-pill",
                activeTab === tab.key ? "tab-pill-active" : "tab-pill-inactive"
              )}
            >
              <span className="sm:hidden">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        <HorizontalScrollRow className="md:hidden">
          {currentProjects.map((project) => (
            <ScrollItem key={project.id}>
              <ProjectCard project={project} activeTab={activeTab} compact />
            </ScrollItem>
          ))}
        </HorizontalScrollRow>

        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {currentProjects.map((project) => (
            <ProjectCard key={project.id} project={project} activeTab={activeTab} />
          ))}
        </div>
      </div>
    </section>
  );
}
