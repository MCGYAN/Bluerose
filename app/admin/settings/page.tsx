"use client";

export default function AdminSettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-semibold text-text">Settings</h1>
        <p className="text-text/60 text-sm mt-1">Configure website and company settings.</p>
      </div>

      <div className="space-y-6 max-w-2xl">
        <div className="bg-white rounded-xl border border-border shadow-soft p-6">
          <h2 className="font-semibold text-text mb-4">Company Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Company Name</label>
              <input type="text" defaultValue="BlueRose Limited" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Tagline</label>
              <input type="text" defaultValue="Building quality communities and creating property ownership opportunities for families and investors across Ghana." className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Office Address</label>
              <textarea rows={2} defaultValue="No. 14 Independence Avenue, East Legon, Accra, Ghana" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm resize-none" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-soft p-6">
          <h2 className="font-semibold text-text mb-4">Contact Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Primary Phone</label>
              <input type="text" defaultValue="+233 30 123 4567" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text/70 mb-1.5">Email</label>
              <input type="email" defaultValue="info@bluerosegh.com" className="w-full px-3 py-2.5 rounded-lg border border-border bg-background text-sm" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border shadow-soft p-6">
          <h2 className="font-semibold text-text mb-4">Notification Preferences</h2>
          <div className="space-y-3">
            {["New inquiry notifications", "Site visit booking alerts", "Weekly activity summary"].map((pref) => (
              <label key={pref} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                <span className="text-sm text-text/70">{pref}</span>
              </label>
            ))}
          </div>
        </div>

        <button className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">
          Save Settings
        </button>
      </div>
    </div>
  );
}
