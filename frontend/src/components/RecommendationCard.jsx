import EmptyState from "./EmptyState";

const List = ({ title, items, tone }) =>
  items && items.length > 0 ? (
    <div>
      <h3 className={`text-sm font-semibold mb-2 ${tone}`}>{title}</h3>
      <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
        {items.map((i, idx) => <li key={idx}>{i}</li>)}
      </ul>
    </div>
  ) : null;

// What the USER sees: the adviser's food recommendations.
const RecommendationCard = ({ recommendation }) => {
  if (!recommendation) return <EmptyState message="No recommendations available yet." />;
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
      <div className="grid sm:grid-cols-3 gap-6">
        <List title="Recommended Foods" items={recommendation.recommendedFoods} tone="text-primary-700" />
        <List title="Foods to Limit" items={recommendation.foodsToLimit} tone="text-amber-600" />
        <List title="Healthy Alternatives" items={recommendation.healthyAlternatives} tone="text-sky-700" />
      </div>
      {recommendation.notes && (
        <div>
          <h3 className="text-sm font-semibold mb-1 text-gray-700">Adviser Notes</h3>
          <p className="text-sm text-gray-600 whitespace-pre-line">{recommendation.notes}</p>
        </div>
      )}
      <p className="text-xs text-gray-400 border-t pt-3">
        General food-awareness and educational information only. It is not a substitute for
        professional medical diagnosis or treatment. If you have allergies, a medical condition,
        or are pregnant, please check your food choices with a qualified healthcare professional.
      </p>
    </div>
  );
};

export default RecommendationCard;
