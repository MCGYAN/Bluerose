"use client";

import { useState } from "react";
import { PropertyCard } from "@/components/ui/PropertyCard";
import { PageHero } from "@/components/ui/PageHero";
import { properties, locations, propertyTypes, budgetRanges, propertyStatuses } from "@/lib/data";

const fieldClass = "form-field";

export default function PropertiesPage() {
  const [location, setLocation] = useState("All Locations");
  const [type, setType] = useState("All Types");
  const [budget, setBudget] = useState("Any Budget");
  const [status, setStatus] = useState("All Status");

  const filtered = properties.filter((p) => {
    if (location !== "All Locations" && !p.location.includes(location)) return false;
    if (type !== "All Types" && p.type !== type) return false;
    if (status !== "All Status" && p.status !== status) return false;
    if (budget === "Under GHS 200,000" && p.startingPrice >= 200000) return false;
    if (budget === "GHS 200,000 – 400,000" && (p.startingPrice < 200000 || p.startingPrice > 400000)) return false;
    if (budget === "GHS 400,000 – 600,000" && (p.startingPrice < 400000 || p.startingPrice > 600000)) return false;
    if (budget === "Above GHS 600,000" && p.startingPrice <= 600000) return false;
    return true;
  });

  return (
    <>
      <PageHero
        title="Available Properties"
        description="Browse homes, townhouses, and land in the Kasoa and Budumburam corridor — developments built for living, investment, and long-term value."
      />

      <section className="section-padding bg-background">
        <div className="section-container">
          <div className="surface-card p-4 sm:p-6 mb-8 sm:mb-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              <div>
                <label className="block text-sm font-medium text-text/70 mb-2">Location</label>
                <select value={location} onChange={(e) => setLocation(e.target.value)} className={fieldClass}>
                  {locations.map((l) => <option key={l}>{l}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text/70 mb-2">Property Type</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className={fieldClass}>
                  {propertyTypes.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text/70 mb-2">Price Range</label>
                <select value={budget} onChange={(e) => setBudget(e.target.value)} className={fieldClass}>
                  {budgetRanges.map((b) => <option key={b}>{b}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-text/70 mb-2">Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)} className={fieldClass}>
                  {propertyStatuses.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          <p className="text-sm text-text/50 mb-6">
            Showing {filtered.length} of {properties.length} properties
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {filtered.map((property) => (
              <div key={property.id} className="contents">
                <PropertyCard {...property} compact className="sm:hidden" />
                <PropertyCard {...property} className="hidden sm:block" />
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-text/50 text-lg">No properties match your filters.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
