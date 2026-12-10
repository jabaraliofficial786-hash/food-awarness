import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers, getAdvisers, createUser } from "../../services/userService";
import { getConsultations, assignAdviser, updateConsultation } from "../../services/consultationService";
import { getFoods } from "../../services/foodService";
import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";
import DashboardCard from "../../components/DashboardCard";
import Modal from "../../components/Modal";
import Pagination from "../../components/Pagination";
import ConsultationDetails from "../../components/ConsultationDetails";
import { FaUsers, FaUserNurse, FaClipboardList, FaAppleAlt } from "react-icons/fa";

const STATUSES = ["Pending", "Under Review", "Assigned", "In Progress", "Completed", "Rejected"];

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, advisers: 0, pending: 0, foods: 0 });
  const [advisers, setAdvisers] = useState([]);
  const [table, setTable] = useState({ items: [], pages: 1 });
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null); // consultation shown in the details modal
  const [message, setMessage] = useState({ type: "", text: "" });
  const [newAdviser, setNewAdviser] = useState({ name: "", email: "", specialization: "", password: "" });

  const loadStats = async () => {
    const [usersRes, adviserList, pendingRes, foodsRes] = await Promise.all([
      getUsers({ role: "user", limit: 1 }),
      getAdvisers(),
      getConsultations({ status: "Pending", limit: 1 }),
      getFoods({ limit: 1 }),
    ]);
    setStats({ users: usersRes.total, advisers: adviserList.length, pending: pendingRes.total, foods: foodsRes.total });
    setAdvisers(adviserList);
  };

  const loadTable = () =>
    getConsultations({ status: statusFilter, page, limit: 8 })
      .then(setTable)
      .catch(() => flash("error", "Unable to load consultation requests"));

  useEffect(() => {
    Promise.all([loadStats(), loadTable()])
      .catch(() => flash("error", "Unable to load dashboard data"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!loading) loadTable();
  }, [statusFilter, page]);

  const refresh = () => Promise.all([loadStats(), loadTable()]);
  const flash = (type, text) => setMessage({ type, text });

  const handleAssign = async (consultationId, adviserId) => {
    if (!adviserId) return;
    try {
      await assignAdviser(consultationId, adviserId);
      flash("ok", "Adviser assigned successfully");
      refresh();
    } catch (err) {
      flash("error", err.response?.data?.message || "Unable to assign adviser");
    }
  };

  const handleStatus = async (consultationId, status) => {
    try {
      await updateConsultation(consultationId, { status });
      flash("ok", "Status updated");
      refresh();
    } catch (err) {
      flash("error", err.response?.data?.message || "Unable to update status");
    }
  };

  const handleAddAdviser = async (e) => {
    e.preventDefault();
    try {
      await createUser({ ...newAdviser, role: "adviser" });
      flash("ok", "Adviser added successfully");
      setNewAdviser({ name: "", email: "", specialization: "", password: "" });
      refresh();
    } catch (err) {
      flash("error", err.response?.data?.message || "Unable to add adviser");
    }
  };

  if (loading) return <LoadingSpinner label="Loading admin dashboard..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Admin Dashboard</h1>
          <p className="text-gray-500">Manage users, advisers, consultations, and food data.</p>
        </div>
        <div className="flex gap-3">
          <Link to="/admin/users" className="px-4 py-2.5 bg-white border border-primary-200 text-primary-700 rounded-lg font-medium hover:bg-primary-50">
            Manage Users
          </Link>
          <Link to="/admin/foods" className="px-4 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
            Manage Foods
          </Link>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <DashboardCard label="Total Users" value={stats.users} icon={<FaUsers />} />
        <DashboardCard label="Total Advisers" value={stats.advisers} icon={<FaUserNurse />} />
        <DashboardCard label="Pending Requests" value={stats.pending} icon={<FaClipboardList />} />
        <DashboardCard label="Total Food Items" value={stats.foods} icon={<FaAppleAlt />} />
      </div>

      {message.text && (
        <div className={`mb-4 text-sm px-3 py-2 rounded-md ${message.type === "ok" ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-600"}`}>
          {message.text}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-6 pb-2">
            <h2 className="font-semibold text-gray-800">Consultation Requests</h2>
            <select
              value={statusFilter}
              onChange={(e) => { setPage(1); setStatusFilter(e.target.value); }}
              className="border border-gray-200 rounded-md px-2 py-1 text-sm"
            >
              <option value="">All statuses</option>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>

          {table.items.length === 0 ? (
            <div className="p-6"><EmptyState message="No consultation requests found." /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-left">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Adviser</th>
                    <th className="px-6 py-3">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {table.items.map((c) => (
                    <tr key={c._id} className="border-t border-gray-100">
                      <td className="px-6 py-3">{c.userId?.name || "(deleted user)"}</td>
                      <td className="px-6 py-3">
                        <select
                          value={c.status}
                          onChange={(e) => handleStatus(c._id, e.target.value)}
                          className="border border-gray-200 rounded-md px-2 py-1 text-sm"
                        >
                          {STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </td>
                      <td className="px-6 py-3">
                        <select
                          value={c.assignedAdviser?._id || ""}
                          onChange={(e) => handleAssign(c._id, e.target.value)}
                          className="border border-gray-200 rounded-md px-2 py-1 text-sm"
                        >
                          <option value="">Select adviser</option>
                          {advisers.map((a) => (
                            <option key={a._id} value={a._id}>{a.name} — {a.specialization}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-6 py-3">
                        <button onClick={() => setSelected(c)} className="text-primary-600 font-medium hover:underline">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="px-6 pb-6"><Pagination page={page} pages={table.pages} onChange={setPage} /></div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-fit">
          <h2 className="font-semibold text-gray-800 mb-4">Add New Adviser</h2>
          <form onSubmit={handleAddAdviser} className="space-y-3">
            <input
              placeholder="Name" required value={newAdviser.name}
              onChange={(e) => setNewAdviser({ ...newAdviser, name: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              placeholder="Email" type="email" required value={newAdviser.email}
              onChange={(e) => setNewAdviser({ ...newAdviser, email: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              placeholder="Specialization" value={newAdviser.specialization}
              onChange={(e) => setNewAdviser({ ...newAdviser, specialization: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              placeholder="Password (min 6 characters)" required minLength={6} value={newAdviser.password}
              onChange={(e) => setNewAdviser({ ...newAdviser, password: e.target.value })}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
            />
            <button className="w-full bg-primary-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-primary-700">
              Add Adviser
            </button>
          </form>
        </div>
      </div>

      {selected && (
        <Modal title={`Consultation - ${selected.userId?.name || "User"}`} wide onClose={() => setSelected(null)}>
          <ConsultationDetails consultation={selected} />
        </Modal>
      )}
    </div>
  );
};

export default AdminDashboard;
