const steps = ["Pending", "Under Review", "Assigned", "In Progress", "Completed"];

const StatusTracker = ({ status }) => {
  if (status === "Rejected") {
    return (
      <div className="inline-block px-3 py-1.5 rounded-full text-xs font-medium bg-red-50 text-red-600">
        Rejected - please contact support or submit a new request
      </div>
    );
  }
  const currentIndex = steps.indexOf(status);
  return (
    <div className="flex flex-wrap gap-2">
      {steps.map((step, i) => {
        const active = i <= currentIndex;
        return (
          <div
            key={step}
            className={`px-3 py-1.5 rounded-full text-xs font-medium ${
              active ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-400"
            }`}
          >
            {step}
          </div>
        );
      })}
    </div>
  );
};

export default StatusTracker;
