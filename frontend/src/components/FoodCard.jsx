import { Link } from "react-router-dom";
import { handleImageError, resolveImageUrl } from "../utils/imageFallback";

const FoodCard = ({ food }) => {
  const isLimit = food.category === "Foods to Limit";

  return (
    <Link
      to={`/foods/${food._id}`}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-200 overflow-hidden border border-gray-100 flex flex-col"
    >
      <div className="relative h-48 w-full overflow-hidden bg-primary-50">
        <img
          src={resolveImageUrl(food.image)}
          alt={food.name}
          onError={handleImageError}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${
            isLimit ? "bg-amber-100 text-amber-800" : "bg-white/95 text-primary-700"
          }`}
        >
          {food.category}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-gray-800 text-lg mb-1.5 group-hover:text-primary-700 transition-colors">
          {food.name}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 flex-1">{food.description}</p>

        {food.nutrients && (
          <p className="mt-3 pt-3 border-t border-gray-100 text-xs text-gray-500 line-clamp-1">
            <span className="font-semibold text-gray-600">Key nutrients: </span>
            {food.nutrients}
          </p>
        )}

        <div className="mt-3 text-xs font-semibold text-primary-600 group-hover:translate-x-0.5 transition-transform">
          View Nutrition Details →
        </div>
      </div>
    </Link>
  );
};

export default FoodCard;
