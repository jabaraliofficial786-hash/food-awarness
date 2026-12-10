import { useEffect, useState } from "react";
import { getFoods, createFood, updateFood, deleteFood } from "../../services/foodService";
import LoadingSpinner from "../../components/LoadingSpinner";
import EmptyState from "../../components/EmptyState";
import { handleImageError, resolveImageUrl } from "../../utils/imageFallback";
import { FaPlus, FaEdit, FaTrash, FaTimes } from "react-icons/fa";

const categories = [
  "Fruits", "Vegetables", "Grains", "Protein", "Dairy",
  "Nuts & Seeds", "Beverages", "Healthy Snacks", "Foods to Limit",
];

const emptyForm = {
  name: "", category: "Fruits", description: "", benefits: "", nutrients: "",
  servingInformation: "", foodsToLimitNote: "", healthyAlternatives: "", safetyNotes: "",
};

const AdminFoods = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [message, setMessage] = useState({ type: "", text: "" });

  const load = () => {
    setLoading(true);
    getFoods({ limit: 200 })
      .then((data) => setFoods(data.items))
      .catch(() => setMessage({ type: "error", text: "Unable to load food items" }))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImageFile(null);
    setPreview("");
    setFormError("");
    setShowForm(true);
  };

  const openEdit = (food) => {
    setEditingId(food._id);
    setForm({
      name: food.name || "", category: food.category || "Fruits",
      description: food.description || "", benefits: food.benefits || "",
      nutrients: food.nutrients || "", servingInformation: food.servingInformation || "",
      foodsToLimitNote: food.foodsToLimitNote || "", healthyAlternatives: food.healthyAlternatives || "",
      safetyNotes: food.safetyNotes || "",
    });
    setImageFile(null);
    setPreview(food.image ? resolveImageUrl(food.image) : "");
    setFormError("");
    setShowForm(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError("");
    setMessage({ type: "", text: "" });
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([key, val]) => fd.append(key, val));
      if (imageFile) fd.append("image", imageFile);

      if (editingId) {
        await updateFood(editingId, fd);
        setMessage({ type: "ok", text: "Food updated successfully" });
      } else {
        await createFood(fd);
        setMessage({ type: "ok", text: "Food added successfully" });
      }
      setShowForm(false);
      load();
    } catch (err) {
      setFormError(err.response?.data?.message || "Unable to save food item");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this food item?")) return;
    try {
      await deleteFood(id);
      setMessage({ type: "ok", text: "Food deleted successfully" });
      load();
    } catch (err) {
      setMessage({ type: "error", text: err.response?.data?.message || "Unable to delete food item" });
    }
  };

  const field = (name, label, textarea = false, required = false) => (
    <div>
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {textarea ? (
        <textarea
          value={form[name]} rows={2} required={required}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
      ) : (
        <input
          value={form[name]} required={required}
          onChange={(e) => setForm({ ...form, [name]: e.target.value })}
          className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
        />
      )}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Food Management</h1>
          <p className="text-gray-500 text-sm">Add, edit, or remove food items shown on the public Foods page.</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700"
        >
          <FaPlus /> Add Food
        </button>
      </div>

      {message.text && (
        <div className={`mb-4 text-sm px-3 py-2 rounded-md ${message.type === "ok" ? "bg-primary-50 text-primary-700" : "bg-red-50 text-red-600"}`}>
          {message.text}
        </div>
      )}

      {loading ? (
        <LoadingSpinner label="Loading food items..." />
      ) : foods.length === 0 ? (
        <EmptyState message="No food items found." />
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-3">Image</th>
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {foods.map((f) => (
                <tr key={f._id} className="border-t border-gray-100">
                  <td className="px-6 py-3">
                    <img src={resolveImageUrl(f.image)} alt={f.name} onError={handleImageError} className="h-10 w-10 rounded-md object-cover" />
                  </td>
                  <td className="px-6 py-3 font-medium text-gray-700">{f.name}</td>
                  <td className="px-6 py-3">{f.category}</td>
                  <td className="px-6 py-3 flex gap-3">
                    <button onClick={() => openEdit(f)} className="text-primary-600 hover:underline flex items-center gap-1">
                      <FaEdit /> Edit
                    </button>
                    <button onClick={() => handleDelete(f._id)} className="text-red-500 hover:underline flex items-center gap-1">
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 relative">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <FaTimes size={18} />
            </button>
            <h2 className="text-lg font-bold text-gray-800 mb-4">{editingId ? "Edit Food" : "Add Food"}</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {field("name", "Food Name", false, true)}

              <div>
                <label className="text-sm font-medium text-gray-700">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="mt-1 w-full border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Image (jpg, jpeg, png, webp)</label>
                <input type="file" accept=".jpg,.jpeg,.png,.webp" onChange={handleImageChange}
                  className="mt-1 w-full text-sm" />
                {preview && <img src={preview} alt="preview" onError={handleImageError} className="mt-2 h-24 w-24 object-cover rounded-lg" />}
              </div>

              {field("description", "Description", true)}
              {field("benefits", "Benefits", true)}
              {field("nutrients", "Nutrients", true)}
              {field("servingInformation", "Healthy Serving Ideas", true)}
              {field("foodsToLimitNote", "Things to Consider", true)}
              {field("healthyAlternatives", "Healthy Alternatives", true)}
              {field("safetyNotes", "Safety / Awareness Notes", true)}

              {formError && <div className="text-sm bg-red-50 text-red-600 px-3 py-2 rounded-md">{formError}</div>}

              <button
                disabled={saving}
                className="w-full bg-primary-600 text-white py-2.5 rounded-lg font-medium hover:bg-primary-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : editingId ? "Update Food" : "Add Food"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminFoods;
