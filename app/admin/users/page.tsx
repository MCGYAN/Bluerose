const users = [
  { id: 1, name: "Samuel Adjei", email: "samuel.adjei@bluerosegh.com", role: "Super Admin", status: "Active" },
  { id: 2, name: "Grace Mensah", email: "grace.mensah@bluerosegh.com", role: "Operations Manager", status: "Active" },
  { id: 3, name: "Daniel Owusu", email: "daniel.owusu@bluerosegh.com", role: "Sales Manager", status: "Active" },
  { id: 4, name: "Patricia Agyeman", email: "patricia.agyeman@bluerosegh.com", role: "Finance Manager", status: "Active" },
  { id: 5, name: "Emmanuel Quaye", email: "emmanuel.quaye@bluerosegh.com", role: "Content Editor", status: "Inactive" },
];

export default function AdminUsersPage() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-text">Users</h1>
          <p className="text-text/60 text-sm mt-1">Manage admin users and access roles.</p>
        </div>
        <button className="px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary/90">
          Add User
        </button>
      </div>

      <div className="admin-table-wrap bg-white rounded-xl border border-border shadow-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-border bg-background/50">
                <th className="text-left px-5 py-3 font-medium text-text/60">Name</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Email</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Role</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Status</th>
                <th className="text-left px-5 py-3 font-medium text-text/60">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </span>
                      </div>
                      <span className="font-medium text-text">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-text/60">{user.email}</td>
                  <td className="px-5 py-3 text-text/60">{user.role}</td>
                  <td className="px-5 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                      user.status === "Active" ? "bg-success/10 text-success" : "bg-border text-text/50"
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <button className="text-xs text-primary font-medium hover:underline mr-3">Edit</button>
                    <button className="text-xs text-red-500 font-medium hover:underline">Deactivate</button>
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
