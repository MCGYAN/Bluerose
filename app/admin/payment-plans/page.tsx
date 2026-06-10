"use client";

import { useState } from "react";
import { paymentPlans, properties } from "@/lib/data";
import { Plus, Pencil, Trash2, X } from "lucide-react";

export default function AdminPaymentPlansPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-text">Payment Plan Management</h1>
          <p className="text-text/60 text-sm mt-1">Create and manage flexible ownership plans.</p>
        </div>
        <button onClick={() => setShowForm(true)} className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">
          <Plus className="w-4 h-4" /> Create Plan
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl border border-border shadow-soft p-6 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-text">Create / Edit Payment Plan</h2>
            <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-text/40" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Plan Name</label>
              <input type="text" placeholder="Monthly Plan" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Down Payment (%)</label>
              <input type="text" placeholder="20%" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Duration</label>
              <input type="text" placeholder="24–36 months" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Monthly Estimate</label>
              <input type="text" placeholder="From GHS 4,500/month" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-text/70 mb-1.5">Assign to Property</label>
              <select className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm">
                <option value="">All Properties</option>
                {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg">Save Plan</button>
            <button onClick={() => setShowForm(false)} className="px-4 py-2 border border-border text-sm font-medium rounded-lg">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {paymentPlans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-xl border border-border shadow-soft p-5">
            <h3 className="font-semibold text-text mb-1">{plan.title}</h3>
            <p className="text-xs text-text/50 mb-4">{plan.description}</p>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-text/50">Down Payment</span><span className="font-medium">{plan.downPayment}</span></div>
              <div className="flex justify-between"><span className="text-text/50">Duration</span><span className="font-medium">{plan.duration}</span></div>
              <div className="flex justify-between"><span className="text-text/50">Estimate</span><span className="font-medium text-success">{plan.estimate}</span></div>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-border rounded-lg text-xs font-medium hover:bg-background"><Pencil className="w-3.5 h-3.5" /> Edit</button>
              <button className="px-3 py-2 border border-red-200 rounded-lg text-xs text-red-500 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
