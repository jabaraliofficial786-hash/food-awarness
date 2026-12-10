const LoadingSpinner = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-16 text-gray-500">
    <div className="h-10 w-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-3" />
    <p>{label}</p>
  </div>
);

export default LoadingSpinner;
