"use client";

import { useState } from "react";
import { mediaItems } from "@/lib/data";
import { PageHero } from "@/components/ui/PageHero";
import { PropertyCollageImage, getProjectImageSlot } from "@/components/ui/PropertyCollageImage";
import { cn } from "@/lib/utils";

type Tab = "news" | "updates" | "gallery" | "videos" | "insights";

const tabs: { key: Tab; label: string }[] = [
  { key: "news", label: "News" },
  { key: "updates", label: "Updates" },
  { key: "gallery", label: "Gallery" },
  { key: "videos", label: "Videos" },
  { key: "insights", label: "Insights" },
];

export default function MediaPage() {
  const [activeTab, setActiveTab] = useState<Tab>("news");

  return (
    <>
      <PageHero
        title="News and updates"
        description="Construction progress, company announcements, and notes from our Kasoa and Budumburam sites."
      />

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="mobile-scroll-tabs mb-8 sm:mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={cn(
                  "tab-pill",
                  activeTab === tab.key ? "tab-pill-active" : "tab-pill-inactive"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {(activeTab === "news" || activeTab === "updates" || activeTab === "insights") && (
            <div id={activeTab === "news" ? "news" : activeTab === "updates" ? "updates" : undefined}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeTab === "news"
                  ? mediaItems.news
                  : activeTab === "updates"
                  ? mediaItems.updates
                  : mediaItems.insights
                ).map((item) => (
                  <article key={item.id} className="card-interactive overflow-hidden">
                    <PropertyCollageImage
                      slot={getProjectImageSlot(item.title)}
                      alt={item.title}
                      className="rounded-none"
                    />
                    <div className="p-5">
                      <p className="text-xs font-medium text-primary/70 uppercase tracking-wide mb-2">
                        {item.category}
                      </p>
                      <h3 className="font-heading text-lg font-semibold text-text mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-muted mb-3">{item.excerpt}</p>
                      <time className="text-xs text-text-muted/70">{item.date}</time>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {activeTab === "gallery" && (
            <div id="gallery" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <PropertyCollageImage
                  key={i}
                  slot={i % 6}
                  alt={`Site photo ${i + 1}`}
                  aspectClass="aspect-square"
                  className="rounded-lg border border-border overflow-hidden"
                />
              ))}
            </div>
          )}

          {activeTab === "videos" && (
            <div id="videos" className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                "BlueRose Gardens site walkthrough",
                "Conversation with our CEO on affordable housing",
                "Heights extension — construction update",
                "The Mensah family on buying their first home",
              ].map((title) => (
                <article key={title} className="card-interactive overflow-hidden">
                  <PropertyCollageImage
                    slot={getProjectImageSlot(title)}
                    alt={title}
                    className="rounded-none"
                  />
                  <div className="p-4 sm:p-5">
                    <p className="text-xs text-primary/70 mb-1">Video</p>
                    <h3 className="font-heading font-semibold text-text">{title}</h3>
                    <p className="text-sm text-text-muted mt-2">Full videos coming soon.</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
