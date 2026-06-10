import { recentActivity, appointments, inquiries } from "@/lib/data";
import { Building2, FolderKanban, Calendar, MessageSquare } from "lucide-react";

const stats = [
  { label: "Total Properties", value: "6", icon: Building2, color: "text-primary bg-primary/10" },
  { label: "Total Projects", value: "9", icon: FolderKanban, color: "text-secondary bg-secondary/10" },
  { label: "Site Visits", value: "24", icon: Calendar, color: "text-success bg-success/10" },
  { label: "Pending Inquiries", value: "3", icon: MessageSquare, color: "text-primary bg-primary/10" },
];

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="font-heading text-xl sm:text-2xl font-semibold text-text mb-2">Dashboard Overview</h1>
      <p className="text-text/60 text-sm mb-8">Welcome back. Here&apos;s what&apos;s happening at BlueRose Limited.</p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-5 border border-border shadow-soft">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-2xl font-bold text-text">{stat.value}</p>
            <p className="text-sm text-text/50 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-border shadow-soft overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-text">Recent Activity</h2>
          </div>
          <div className="divide-y divide-border">
            {recentActivity.map((item) => (
              <div key={item.id} className="px-5 py-4">
                <p className="text-sm font-medium text-text">{item.action}</p>
                <p className="text-xs text-text/50 mt-0.5">{item.detail}</p>
                <p className="text-xs text-text/30 mt-1">{item.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-xl border border-border shadow-soft overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-text">Recent Appointments</h2>
          </div>
          <div className="admin-table-wrap">
            <table className="w-full text-sm min-w-[520px]">
              <thead>
                <tr className="border-b border-border bg-background/50">
                  <th className="text-left px-5 py-3 font-medium text-text/60">Customer</th>
                  <th className="text-left px-5 py-3 font-medium text-text/60">Property</th>
                  <th className="text-left px-5 py-3 font-medium text-text/60">Date</th>
                  <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {appointments.slice(0, 4).map((appt) => (
                  <tr key={appt.id}>
                    <td className="px-5 py-3 text-text">{appt.customerName}</td>
                    <td className="px-5 py-3 text-text/60">{appt.propertyInterest}</td>
                    <td className="px-5 py-3 text-text/60">{appt.visitDate}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        appt.status === "Confirmed" ? "bg-success/10 text-success" :
                        appt.status === "Pending" ? "bg-secondary/10 text-secondary" :
                        "bg-border text-text/50"
                      }`}>
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pending Inquiries summary */}
      <div className="mt-6 bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h2 className="font-semibold text-text">Pending Inquiries</h2>
          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-semibold">
            {inquiries.filter((i) => i.status !== "Resolved").length} open
          </span>
        </div>
        <div className="admin-table-wrap">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60">Name</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Subject</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Date</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries.map((inq) => (
                <tr key={inq.id}>
                  <td className="px-5 py-3 text-text">{inq.name}</td>
                  <td className="px-5 py-3 text-text/60">{inq.subject}</td>
                  <td className="px-5 py-3 text-text/60">{inq.date}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      inq.status === "New" ? "bg-secondary/10 text-secondary" :
                      inq.status === "In Progress" ? "bg-primary/10 text-primary" :
                      "bg-success/10 text-success"
                    }`}>
                      {inq.status}
                    </span>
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
