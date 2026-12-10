import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers, createUser, updateUser, deleteUser } from "../../services/userService";
import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";
import Modal from "../../components/Modal";
import Pagination from "../../components/Pagination";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";

const emptyForm = {
  name: "", email: "", phone: "", password: "",
  qualification: "", specialization: "", experience: "", bio: "", availability: "available",
};

const AdminUsers = () => {
  const [role, setRole] = useState("user"); // "user" | "adviser"
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | "new" | user object
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const load = () => {
    setLoading(true);
    return getUsers({ role, search, page, limit: 10 })
      .then(setData)
      .catch(() => setMessage({ type: "error", text: "Unable to load users" }))
      .finally(() => setLoading(false));
  };

  // small delay so we don't hit the server on every keystroke while searching
  useEffect(() => {
    const t = setTimeout(load, 300);
    return () => clearTimeout(t);
  }, [role, search, page]);

  const switchRole = (r) => { setRole(r); setSearch(""); setPage(1); setMessage({ type: "", text: "" }); };

  const openNew = () => { setForm(emptyForm); setFormError(""); setEditing("new"); };
  const openEdit = (u) => {
    setForm({
      name: u.name || "", email: u.email || "", phone: u.phone || "", password: "",
      qualification: u.qualification || "", specialization: u.specialization || "",
      experience: u.experience || "", bio: u.bio || "", availability: u.availability || "available",
    });
    setFormError("");
    setEditing(u);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    try {
      const payload = { ...form };
      if (!payload.password) delete payload.password; // blank = keep the current password
      if (editing === "new") {
        await createUser({ ...payload, role: "adviser" });
        setMessage({ type: "ok", text: "Adviser added successfully" });
      } else {
        await updateUser(editing._id, payload);
        setMessage({ type: "ok", text: "Saved successfully" });
      }
      setEditing(null);
      load();
    } catch (err) {
      setFormError(err.response?.data?.message || "Unable to save");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (u) => {
    const warning =
      u.role === "user"
        ? `Delete ${u.name}? Their consultation, messages and recommendations will be deleted too.`
        : `Delete adviser ${u.name}? Their open consultations will go back to Pending.`;
    if (!window.confirm(warning)) return;
    try {
      await deleteUser(u._id);
      setMessage({ type: "ok", text: "User deleted successfully" });
      load();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Unable to delete" });
    }
  };

  const isAdviserForm = role === "adviser";
  const input = (name, label, props = {}) => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        value={form[name]}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        {...props}
      />
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <Link to="/admin/dashboard" className="text-primary-600 text-sm font-medium">← Back to Dashboard</Link>

      <div className="flex flex-wrap items-center justify-between gap-3 mt-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
          <p className="text-gray-500 text-sm">View, edit and delete users and advisers.</p>
        </div>
        {isAdviserForm && (
          <button onClick={openNew} className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
            <FaPlus /> Add Adviser
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <div className="flex rounded-lg border border-gray-200 overflow-hidden">
          {[["user", "Users"], ["adviser", "Advisers"]].map(([r, label]) => (
            <button
              key={r}
              onClick={() => switchRole(r)}
              className={`px-4 py-2 text-sm font-medium ${role === r ? "bg-primary-600 text-white" : "bg-white text-gray-600"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
          placeholder="Search by name or email..."
          className="flex-1 min-w-[200px] border border-gray-200 rounded-lg px-4 py-2 text-sm"
        />
      </div>

      {message.text && (
        <div className={`mb-4 text-sm px-3 py-2 rounded-md ${message.type === "ok" ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-600"}`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading..." />
      ) : data.items.length === 0 ? (
        <EmptyState message={role === "user" ? "No users found." : "No advisers found."} />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Email</th>
                <th className="px-6 py-3">Phone</th>
                {isAdviserForm && <th className="px-6 py-3">Specialization</th>}
                <th className="px-6 py-3">Registered</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((u) => (
                <tr key={u._id} className="border-t border-gray-100">
                  <td className="px-6 py-3 font-medium text-gray-700">{u.name}</td>
                  <td className="px-6 py-3">{u.email}</td>
                  <td className="px-6 py-3">{u.phone || "—"}</td>
                  {isAdviserForm && <td className="px-6 py-3">{u.specialization || "—"}</td>}
                  <td className="px-6 py-3">{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-3 whitespace-nowrap">
                    <button onClick={() => openEdit(u)} className="text-primary-600 hover:underline inline-flex items-center gap-1 mr-4">
                      <FaEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(u)} className="text-red-500 hover:underline inline-flex items-center gap-1">
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={page} pages={data.pages} onChange={setPage} />

      {editing && (
        <Modal
          title={editing === "new" ? "Add Adviser" : isAdviserForm ? "Edit Adviser" : "Edit User"}
          onClose={() => setEditing(null)}
        >
          <form onSubmit={handleSave} className="space-y-4">
            {input("name", "Name", { required: true })}
            {input("email", "Email", { type: "email", required: true })}
            {input("phone", "Phone")}
            {isAdviserForm && (
              <>
                {input("specialization", "Specialization")}
                {input("qualification", "Qualification")}
                {input("experience", "Experience")}
                <div>
                  <label className="text-sm font-medium text-gray-700">Bio</label>
                  <textarea
                    rows={2} value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Availability</label>
                  <select
                    value={form.availability}
                    onChange={(e) => setForm({ ...form, availability: e.target.value })}
                    className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="available">Available</option>
                    <option value="busy">Busy</option>
                    <option value="unavailable">Unavailable</option>
                  </select>
                </div>
              </>
            )}
            {input("password", editing === "new" ? "Password" : "New Password (leave blank to keep current)", {
              type: "text", minLength: 6, required: editing === "new", placeholder: "min 6 characters",
            })}

            {formError && <div className="text-sm bg-red-50 text-red-600 px-3 py-2 rounded-md">{formError}</div>}

            <button
              disabled={saving}
              className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save"}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default AdminUsers;
