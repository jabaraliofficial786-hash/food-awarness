import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { submitConsultation, getMyConsultation } from "../services/consultationService";
import LoadingSpinner from "../components/LoadingSpinner";

const initial = {
  age: "", gender: "", location: "", foodPreference: "Vegetarian",
  breakfast: "", lunch: "", dinner: "", snacks: "",
  foodDifficulties: "", allergies: "", foodsAvoided: "",
  consultationRequirement: "", additionalInformation: "",
};

const Consultation = () => {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [checking, setChecking] = useState(true);
  const [activeConsultation, setActiveConsultation] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    getMyConsultation()
      .then((data) => {
        if (!cancelled && data && !["Completed", "Rejected"].includes(data.status)) {
          setActiveConsultation(data);
        }
      })
      .catch(() => {})
      .finally(() => !cancelled && setChecking(false));
    return () => { cancelled = true; };
  }, []);

  const required = ["age", "gender", "foodPreference", "consultationRequirement"];

  const validate = () => {
    const next = {};
    required.forEach((f) => { if (!form[f]) next[f] = "This field is required"; });
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setServerError("");
    try {
      await submitConsultation(form);
      setSubmitted(true);
    } catch (err) {
      setServerError(err.response?.data?.message || "Unable to submit your request. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const input = (name, label, textarea = false) => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {textarea ? (
        <textarea
          value={form[name]} rows={3}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      ) : (
        <input
          value={form[name]}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      )}
      {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
    </div>
  );

  if (checking) return <LoadingSpinner label="Checking your consultation status..." />;

  if (submitted || activeConsultation) {
    return (
      <div className="max-w-lg mx-auto text-center py-24 px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {submitted ? "Your consultation request has been submitted." : "You already have an active consultation request."}
        </h1>
        <p className="text-gray-500 mb-6">Status: {activeConsultation?.status || "Pending Admin Review"}</p>
        <button
          onClick={() => navigate("/user/dashboard")}
          className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700"
        >
          Go to My Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Consultation Form</h1>
      <p className="text-gray-500 mb-8">Tell us about your food habits so we can match you with the right adviser.</p>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {input("age", "Age")}
          <div>
            <label className="text-sm font-medium text-gray-700">Gender</label>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
              className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
            >
              <option value="">Select</option>
              <option>Male</option><option>Female</option><option>Other</option>
            </select>
            {errors.gender && <p className="text-xs text-red-500 mt-1">{errors.gender}</p>}
          </div>
        </div>

        {input("location", "Location")}

        <div>
          <label className="text-sm font-medium text-gray-700">Food Preference</label>
          <select
            value={form.foodPreference}
            onChange={(e) => setForm({ ...form, foodPreference: e.target.value })}
            className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2"
          >
            <option>Vegetarian</option><option>Non-Vegetarian</option><option>Vegan</option><option>Other</option>
          </select>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Daily Food Pattern</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {input("breakfast", "Breakfast")}
            {input("lunch", "Lunch")}
            {input("dinner", "Dinner")}
            {input("snacks", "Snacks")}
          </div>
        </div>

        {input("foodDifficulties", "Food Difficulties", true)}
        {input("allergies", "Food Allergies", true)}
        {input("foodsAvoided", "Foods Usually Avoided", true)}
        {input("consultationRequirement", "Primary Consultation Requirement", true)}
        {input("additionalInformation", "Additional Information", true)}

        {serverError && <div className="text-sm bg-red-50 text-red-600 px-3 py-2 rounded-md">{serverError}</div>}

        <button
          disabled={loading}
          className="w-full bg-primary-600 text-white py-3 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
        >
          {loading ? "Submitting..." : "Submit Consultation Request"}
        </button>
      </form>
    </div>
  );
};

export default Consultation;
