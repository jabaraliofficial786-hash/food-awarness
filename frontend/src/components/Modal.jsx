import { FaTimes } from "react-icons/fa";

const Modal = ({ title, onClose, wide = false, children }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={onClose}>
    <div
      className={`bg-white rounded-2xl w-full ${wide ? "max-w-3xl" : "max-w-lg"} max-h-[90vh] overflow-y-auto p-6 relative`}
      onClick={(e) => e.stopPropagation()}
    >
      <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600" aria-label="Close">
        <FaTimes size={18} />
      </button>
      {title && <h2 className="text-lg font-bold text-gray-800 mb-4 pr-8">{title}</h2>}
      {children}
    </div>
  </div>
);

export default Modal;
