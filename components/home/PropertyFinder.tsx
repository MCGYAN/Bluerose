"use client";

import { locations, propertyTypes, budgetRanges } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function PropertyFinder() {
  return (
    <section className="relative -mt-6 sm:-mt-10 md:-mt-12 z-10 pb-4">
      <div className="section-container">
        <div className="surface-card p-4 sm:p-6 md:p-8 shadow-card sm:shadow-soft">
          <div className="mb-5 sm:mb-6">
            <h2 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-2">
              Find a property
            </h2>
            <p className="text-sm text-text-muted max-w-2xl leading-relaxed">
              Search by location, type, and budget across our Kasoa and Budumburam listings.
            </p>
          </div>

          <form
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="col-span-2 sm:col-span-1">
              <label className="form-label">Location</label>
              <select className="form-field">
                {locations.map((loc) => (
                  <option key={loc}>{loc}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="form-label">Property type</label>
              <select className="form-field">
                {propertyTypes.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="form-label">Budget</label>
              <select className="form-field">
                {budgetRanges.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>
            </div>
            <div className="col-span-2 flex items-end sm:col-span-2 lg:col-span-1">
              <Button type="submit" className="w-full">
                Search properties
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
