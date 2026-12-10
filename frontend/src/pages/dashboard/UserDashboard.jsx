import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyConsultation } from "../../services/consultationService";
import { getRecommendation } from "../../services/recommendationService";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../context/ChatContext";
import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";
import StatusTracker from "../../components/StatusTracker";
import DashboardCard from "../../components/DashboardCard";
import ChatWindow from "../../components/ChatWindow";
import ConsultationDetails from "../../components/ConsultationDetails";
import RecommendationCard from "../../components/RecommendationCard";
import Modal from "../../components/Modal";
import { FaClipboardList, FaUserNurse, FaComments } from "react-icons/fa";

const UserDashboard = () => {
  const { user } = useAuth();
  const { unread } = useChat();
  const [consultation, setConsultation] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getMyConsultation()
      .then(async (c) => {
        if (cancelled) return;
        setConsultation(c);
        if (c) setRecommendation(await getRecommendation(c._id).catch(() => null));
      })
      .catch(() => !cancelled && setError("Unable to load your consultation details."))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, []);

  if (loading) return <LoadingSpinner label="Loading your dashboard..." />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Welcome, {user?.name}</h1>
      <p className="text-gray-500 mb-8">Here's an overview of your food consultation.</p>

      <div className="grid sm:grid-cols-3 gap-5 mb-10">
        <DashboardCard label="Consultation Status" value={consultation?.status || "Not started"} icon={<FaClipboardList />} />
        <DashboardCard label="Assigned Adviser" value={consultation?.assignedAdviser?.name || "Not yet assigned"} icon={<FaUserNurse />} />
        <DashboardCard label="Unread Messages" value={unread.total} icon={<FaComments />} />
      </div>

      {error && <div className="mb-6 text-sm bg-red-50 text-red-600 px-4 py-3 rounded-lg">{error}</div>}

      {!consultation ? (
        <EmptyState message={
          <span>
            No consultation requests found. <Link to="/consultation" className="text-primary-600 font-medium">Start one now →</Link>
          </span>
        } />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="font-semibold text-gray-800">My Food Difficulties</h2>
            <div className="flex items-center gap-4">
              {["Completed", "Rejected"].includes(consultation.status) && (
                <Link to="/consultation" className="text-sm text-primary-600 font-medium hover:underline">
                  Submit New Request →
                </Link>
              )}
              <button onClick={() => setShowDetails(true)} className="text-sm text-primary-600 font-medium hover:underline">
                View Full Details
              </button>
            </div>
          </div>
          <StatusTracker status={consultation.status} />

          <div className="grid md:grid-cols-2 gap-4 mt-6 text-sm">
            <div><span className="text-gray-500">Difficulty: </span>{consultation.foodDifficulties || "—"}</div>
            <div><span className="text-gray-500">Food Preference: </span>{consultation.foodPreference || "—"}</div>
            <div><span className="text-gray-500">Foods Avoided: </span>{consultation.foodsAvoided || "—"}</div>
            <div><span className="text-gray-500">Additional Requirements: </span>{consultation.consultationRequirement || "—"}</div>
          </div>

          {consultation.assignedAdviser ? (
            <div className="mt-6 border-t pt-6">
              <h3 className="font-semibold text-gray-800 mb-2">Adviser Information</h3>
              <p className="text-sm text-gray-600">
                {consultation.assignedAdviser.name} — {consultation.assignedAdviser.specialization}
                {consultation.assignedAdviser.experience ? `, ${consultation.assignedAdviser.experience} experience` : ""}
              </p>
            </div>
          ) : (
            <p className="mt-6 border-t pt-6 text-sm text-gray-400">No adviser assigned yet.</p>
          )}
        </div>
      )}

      {consultation && (
        <div className="mt-8">
          <h2 className="font-semibold text-gray-800 mb-3">Food Recommendations</h2>
          <RecommendationCard recommendation={recommendation} />
        </div>
      )}

      {consultation?.assignedAdviser && (
        <div className="mt-8">
          <h2 className="font-semibold text-gray-800 mb-3">Chat with {consultation.assignedAdviser.name}</h2>
          <ChatWindow
            consultationId={consultation._id}
            currentUserId={user?.id}
            title={`Adviser: ${consultation.assignedAdviser.name}`}
          />
        </div>
      )}

      {showDetails && consultation && (
        <Modal title="My Consultation Details" wide onClose={() => setShowDetails(false)}>
          <ConsultationDetails consultation={consultation} />
        </Modal>
      )}
    </div>
  );
};

export default UserDashboard;
