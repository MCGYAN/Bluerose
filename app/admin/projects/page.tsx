"use client";

import { useState } from "react";
import { projects } from "@/lib/data";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PropertyCollageImage, getProjectImageSlot } from "@/components/ui/PropertyCollageImage";
import { Plus, Pencil, X } from "lucide-react";

const allProjects = [
  ...projects.ongoing.map(p => ({ ...p, category: "Ongoing" })),
  ...projects.completed.map(p => ({ ...p, category: "Completed" })),
  ...projects.upcoming.map(p => ({ ...p, category: "Upcoming" })),
];

export default function AdminProjectsPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-text">Project Management</h1>
          <p className="text-text/60 text-sm mt-1">Track and manage development projects.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-border shadow-soft p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-text">Add / Update Project</h2>
            <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-text/40" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Project Name</label>
              <input type="text" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Location</label>
              <input type="text" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Progress (%)</label>
              <input type="number" min="0" max="100" placeholder="65" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Completion Date</label>
              <input type="text" placeholder="December 2026" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text/70 mb-1.5">Project Photos</label>
              <PlaceholderImage aspectRatio="video" label="Upload Project Photos Placeholder" className="rounded-lg" />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg">Save Project</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-border text-sm font-medium rounded-lg">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl border border-border shadow-soft overflow-hidden">
            <PropertyCollageImage
              slot={getProjectImageSlot(project.name)}
              alt={project.name}
              className="rounded-none"
            />
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-semibold text-text text-sm">{project.name}</h3>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary shrink-0">{project.category}</span>
              </div>
              <p className="text-xs text-text/50 mb-3">{project.location}</p>
              {project.progress > 0 && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text/50">Progress</span>
                    <span className="font-semibold text-primary">{project.progress}%</span>
                  </div>
                  <div className="h-1.5 bg-border rounded-full overflow-hidden">
                    <div className="h-full bg-primary rounded-full" style={{ width: `${project.progress}%` }} />
                  </div>
                </div>
              )}
              <p className="text-xs text-text/50 mb-3">Completion: {project.completionDate}</p>
              <button className="inline-flex items-center gap-1.5 text-xs text-primary font-medium hover:underline">
                <Pencil className="w-3.5 h-3.5" /> Update Progress
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
