import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getFoodById } from "../services/foodService";
import LoadingSpinner from "../components/LoadingSpinner";
import { handleImageError, resolveImageUrl } from "../utils/imageFallback";

const Row = ({ label, value }) =>
  !value ? null : (
    <div className="border-t border-gray-100 py-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</h3>
      <p className="text-gray-700">{value}</p>
    </div>
  );

const FoodDetails = () => {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setFood(null);
    getFoodById(id)
      .then((data) => !cancelled && setFood(data))
      .catch(() => !cancelled && setFood(null))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [id]);

  if (loading) return <LoadingSpinner label="Loading food details..." />;
  if (!food) return <div className="text-center py-16 text-gray-400">Food item not found.</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/foods" className="text-primary-600 text-sm font-medium">← Back to Food Information</Link>

      <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <img src={resolveImageUrl(food.image)} alt={food.name} onError={handleImageError} className="w-full h-64 object-cover" />
        <div className="p-8">
          <span className="text-xs font-medium text-primary-600">{food.category}</span>
          <h1 className="text-3xl font-bold text-gray-800 mt-1 mb-4">{food.name}</h1>

          <Row label="Description" value={food.description} />
          <Row label="Nutritional Information" value={food.nutrients} />
          <Row label="Benefits" value={food.benefits} />
          <Row label="Healthy Serving Ideas" value={food.servingInformation} />
          <Row label="Things to Consider" value={food.foodsToLimitNote} />
          <Row label="Healthy Alternatives" value={food.healthyAlternatives} />
          {food.safetyNotes && (
            <div className="mt-4 bg-primary-50 text-primary-800 text-sm rounded-lg p-4">
              {food.safetyNotes}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodDetails;
