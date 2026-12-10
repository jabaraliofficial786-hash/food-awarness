import { useEffect, useState } from "react";
import { getRecommendation, saveRecommendation } from "../services/recommendationService";

const toText = (arr) => (arr || []).join("\n");

// What the ADVISER fills in. One item per line.
const RecommendationForm = ({ consultationId, onSaved }) => {
  const [form, setForm] = useState({ recommendedFoods: "", foodsToLimit: "", healthyAlternatives: "", notes: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setMessage({ type: "", text: "" });
    getRecommendation(consultationId)
      .then((rec) => {
        if (cancelled) return;
        if (rec) {
          setForm({
            recommendedFoods: toText(rec.recommendedFoods),
            foodsToLimit: toText(rec.foodsToLimit),
            healthyAlternatives: toText(rec.healthyAlternatives),
            notes: rec.notes || "",
          });
        } else {
          setForm({ recommendedFoods: "", foodsToLimit: "", healthyAlternatives: "", notes: "" });
        }
      })
      .catch(() => {
        if (!cancelled) setMessage({ type: "error", text: "Unable to load recommendation" });
      })
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [consultationId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      await saveRecommendation({ consultationId, ...form });
      setMessage({ type: "ok", text: "Recommendation saved successfully" });
      if (onSaved) onSaved();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Unable to save recommendation" });
    } finally {
      setSaving(false);
    }
  };

  const area = (name, label, placeholder, rows = 4) => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <textarea
        rows={rows}
        value={form[name]}
        placeholder={placeholder}
        onChange={(e) => setForm({ ...form, [name]: e.target.value })}
        className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
      />
    </div>
  );

  if (loading) return <p className="text-sm text-gray-400">Loading recommendation...</p>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <p className="text-xs text-gray-400">Write one item per line. General food-awareness information only.</p>
      <div className="grid sm:grid-cols-3 gap-4">
        {area("recommendedFoods", "Recommended Foods", "Oats\nBanana\nLentils")}
        {area("foodsToLimit", "Foods to Limit", "Sugary drinks\nDeep fried snacks")}
        {area("healthyAlternatives", "Healthy Alternatives", "Fruit instead of sweets")}
      </div>
      {area("notes", "Adviser Notes / General Tips", "Try to eat meals at regular times...", 3)}

      {message.text && (
        <div className={`text-sm px-3 py-2 rounded-md ${message.type === "ok" ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-600"}`}>
          {message.text}
        </div>
      )}

      <button
        disabled={saving}
        className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
      >
        {saving ? "Saving..." : "Save Recommendation"}
      </button>
    </form>
  );
};

export default RecommendationForm;
