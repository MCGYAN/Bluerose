import { appointments } from "@/lib/data";

export default function AdminAppointmentsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl font-semibold text-text">Appointments</h1>
        <p className="text-text/60 text-sm mt-1">Manage site visit bookings and schedules.</p>
      </div>

      <div className="admin-table-wrap bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60">Customer Name</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Phone Number</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Property Interest</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Visit Date</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td className="px-5 py-3 font-medium text-text">{appt.customerName}</td>
                  <td className="px-5 py-3 text-text/60">{appt.phone}</td>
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
                  <td className="px-5 py-3">
                    <select defaultValue={appt.status} className="text-xs px-2 py-1 rounded border border-border bg-background">
                      <option>Pending</option>
                      <option>Confirmed</option>
                      <option>Completed</option>
                      <option>Cancelled</option>
                    </select>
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
