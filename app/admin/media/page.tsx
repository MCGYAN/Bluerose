"use client";

import { useState } from "react";
import { mediaItems } from "@/lib/data";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Plus, X } from "lucide-react";

export default function AdminMediaPage() {
  const [showForm, setShowForm] = useState(false);

  const allItems = [...mediaItems.news, ...mediaItems.updates, ...mediaItems.insights];

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-text">Media Management</h1>
          <p className="text-text/60 text-sm mt-1">Manage news, articles, videos, and gallery content.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Add Media
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-border shadow-soft p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-text">Add Media Item</h2>
            <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-text/40" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Title</label>
              <input type="text" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Category</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm">
                <option>News</option>
                <option>Project Update</option>
                <option>Industry Insight</option>
                <option>Video</option>
                <option>Gallery</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text/70 mb-1.5">Content / Excerpt</label>
              <textarea rows={3} className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm resize-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text/70 mb-1.5">Media Upload</label>
              <PlaceholderImage aspectRatio="video" label="Media Upload Placeholder" className="rounded-lg" />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg">Publish</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-border text-sm font-medium rounded-lg">Cancel</button>
          </div>
        </div>
      )}

      <div className="admin-table-wrap bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60">Title</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Category</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Date</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {allItems.map((item) => (
                <tr key={item.id + item.category}>
                  <td className="px-5 py-3 font-medium text-text">{item.title}</td>
                  <td className="px-5 py-3"><span className="text-xs font-semibold px-2 py-1 rounded-full bg-secondary/10 text-secondary">{item.category}</span></td>
                  <td className="px-5 py-3 text-text/60">{item.date}</td>
                  <td className="px-5 py-3">
                    <button className="text-xs text-primary font-medium hover:underline">Edit</button>
                    <span className="mx-2 text-border">|</span>
                    <button className="text-xs text-red-500 font-medium hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
