"use client";

import { useState } from "react";
import { properties, locations, propertyTypes, propertyStatuses } from "@/lib/data";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PropertyCollageImage, getPropertyImageSlot } from "@/components/ui/PropertyCollageImage";
import { Plus, Pencil, Trash2, X } from "lucide-react";

export default function AdminPropertiesPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-text">Property Management</h1>
          <p className="text-text/60 text-sm mt-1">Manage available properties and listings.</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setEditingId(null); }}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90"
        >
          <Plus className="w-4 h-4" /> Add Property
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-border shadow-soft p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-text">{editingId ? "Edit Property" : "Add New Property"}</h2>
            <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-text/40" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Property Name</label>
              <input type="text" placeholder="e.g. BlueRose Gardens" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Location</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm">
                {locations.filter(l => l !== "All Locations").map(l => <option key={l}>{l}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Price (GHS)</label>
              <input type="number" placeholder="285000" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Property Type</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm">
                {propertyTypes.filter(t => t !== "All Types").map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Status</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm">
                {propertyStatuses.filter(s => s !== "All Status").map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Upload Image</label>
              <PlaceholderImage aspectRatio="video" label="Image Upload Placeholder" className="rounded-lg" />
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg">Save Property</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-border text-sm font-medium rounded-lg">Cancel</button>
          </div>
        </div>
      )}

      <div className="admin-table-wrap bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60 w-16">Image</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Property</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Location</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Price</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Type</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {properties.map((p) => (
                <tr key={p.id}>
                  <td className="px-5 py-3">
                    <PropertyCollageImage
                      slot={getPropertyImageSlot(p.id)}
                      alt={p.name}
                      aspectClass="aspect-square"
                      className="w-12 h-12 rounded-lg"
                    />
                  </td>
                  <td className="px-5 py-3 font-medium text-text">{p.name}</td>
                  <td className="px-5 py-3 text-text/60">{p.location}</td>
                  <td className="px-5 py-3 text-text/60">{p.price}</td>
                  <td className="px-5 py-3 text-text/60">{p.type}</td>
                  <td className="px-5 py-3">
                    <span className="text-xs font-semibold px-2 py-1 rounded-full bg-success/10 text-success">{p.status}</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <button onClick={() => { setShowForm(true); setEditingId(p.id); }} className="p-1.5 rounded-lg hover:bg-background text-primary"><Pencil className="w-4 h-4" /></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 className="w-4 h-4" /></button>
                    </div>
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
