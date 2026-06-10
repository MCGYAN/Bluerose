import { inquiries } from "@/lib/data";

export default function AdminInquiriesPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-semibold text-text">Inquiries</h1>
        <p className="text-text/60 text-sm mt-1">Review and respond to customer inquiries.</p>
      </div>

      <div className="admin-table-wrap bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60">Name</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Email</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Subject</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Date</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {inquiries.map((inq) => (
                <tr key={inq.id}>
                  <td className="px-5 py-3 font-medium text-text">{inq.name}</td>
                  <td className="px-5 py-3 text-text/60">{inq.email}</td>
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
                  <td className="px-5 py-3">
                    <button className="text-xs text-primary font-medium hover:underline mr-3">View</button>
                    <button className="text-xs text-success font-medium hover:underline">Resolve</button>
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
