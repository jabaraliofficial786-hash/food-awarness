import { useEffect, useState } from "react";
import { getConsultations, updateConsultation } from "../../services/consultationService";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../context/ChatContext";
import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";
import DashboardCard from "../../components/DashboardCard";
import ChatWindow from "../../components/ChatWindow";
import Modal from "../../components/Modal";
import ConsultationDetails from "../../components/ConsultationDetails";
import RecommendationForm from "../../components/RecommendationForm";
import NotificationBadge from "../../components/NotificationBadge";
import { FaUsers, FaHourglassHalf, FaCheckCircle } from "react-icons/fa";

const AdviserDashboard = () => {
  const { user } = useAuth();
  const { unread } = useChat();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeChat, setActiveChat] = useState(null); // consultation open in the chat panel
  const [managing, setManaging] = useState(null); // consultation open in the details/recommendation modal
  const [statusError, setStatusError] = useState("");
  const [loadError, setLoadError] = useState("");

  const load = () =>
    getConsultations({ limit: 100 })
      .then((data) => {
        setLoadError("");
        setItems(data.items || []);
      })
      .catch(() => setLoadError("Unable to load assigned consultations."))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  // keep the open modal's status in sync after a reload (e.g. saving a recommendation moves it to In Progress)
  useEffect(() => {
    if (!managing) return;
    const fresh = items.find((i) => i._id === managing._id);
    if (fresh && fresh.status !== managing.status) setManaging(fresh);
  }, [items]);

  const handleStatus = async (status) => {
    setStatusError("");
    try {
      const updated = await updateConsultation(managing._id, { status });
      setManaging((prev) => ({ ...prev, status: updated.status }));
      load();
    } catch (err) {
      setStatusError(err.response?.data?.message || "Unable to update status");
    }
  };

  if (loading) return <LoadingSpinner label="Loading your assigned users..." />;

  const active = items.filter((c) => c.status === "Assigned" || c.status === "In Progress").length;
  const completed = items.filter((c) => c.status === "Completed").length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, {user?.name}</h1>
      <p className="text-gray-500 mb-8">Your assigned consultations, at a glance.</p>

      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        <DashboardCard label="Assigned Users" value={items.length} icon={<FaUsers />} />
        <DashboardCard label="Active Consultations" value={active} icon={<FaHourglassHalf />} />
        <DashboardCard label="Completed" value={completed} icon={<FaCheckCircle />} />
      </div>

      {loadError && <div className="mb-6 text-sm bg-red-50 text-red-600 px-4 py-3 rounded-lg">{loadError}</div>}

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <h2 className="font-semibold text-gray-800 px-6 pt-6 pb-2">Assigned Users</h2>
          {items.length === 0 ? (
            <div className="p-6"><EmptyState message="No assigned consultations yet." /></div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-500 text-left">
                  <tr>
                    <th className="px-6 py-3">User</th>
                    <th className="px-6 py-3">Requirement</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((c) => (
                    <tr key={c._id} className={`border-t border-gray-100 ${activeChat?._id === c._id ? "bg-primary-50" : ""}`}>
                      <td className="px-6 py-3">{c.userId?.name || "(deleted user)"}</td>
                      <td className="px-6 py-3 max-w-xs truncate">{c.consultationRequirement}</td>
                      <td className="px-6 py-3">
                        <span className="px-2 py-1 rounded-full text-xs bg-primary-50 text-primary-700">{c.status}</span>
                      </td>
                      <td className="px-6 py-3 whitespace-nowrap">
                        <button onClick={() => { setStatusError(""); setManaging(c); }} className="text-primary-600 font-medium hover:underline mr-4">
                          Details &amp; Recommend
                        </button>
                        <button onClick={() => setActiveChat(c)} className="text-primary-600 font-medium hover:underline">
                          Open Chat
                          <NotificationBadge count={unread.byConsultation[c._id] || 0} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div>
          <ChatWindow
            consultationId={activeChat?._id}
            currentUserId={user?.id}
            title={activeChat ? `User: ${activeChat.userId?.name || "(deleted user)"}` : "Chat"}
          />
        </div>
      </div>

      {managing && (
        <Modal title={`Consultation - ${managing.userId?.name || "User"}`} wide onClose={() => setManaging(null)}>
          <ConsultationDetails consultation={managing} />

          <div className="border-t border-gray-100 mt-6 pt-4">
            <h3 className="font-semibold text-gray-800 mb-2">Consultation Status</h3>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2 py-1 rounded-full text-xs bg-primary-50 text-primary-700">{managing.status}</span>
              <select
                value=""
                onChange={(e) => e.target.value && handleStatus(e.target.value)}
                className="border border-gray-200 rounded-md px-2 py-1 text-sm"
              >
                <option value="">Change status...</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            {statusError && <p className="text-xs text-red-500 mt-2">{statusError}</p>}
          </div>

          <div className="border-t border-gray-100 mt-6 pt-4">
            <h3 className="font-semibold text-gray-800 mb-3">Food Recommendations for this user</h3>
            <RecommendationForm consultationId={managing._id} onSaved={load} />
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AdviserDashboard;
