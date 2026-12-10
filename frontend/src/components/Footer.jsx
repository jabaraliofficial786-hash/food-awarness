import { Link } from "react-router-dom";
import { FaLeaf } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-primary-700 text-white mt-16">
    <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
      <div>
        <div className="flex items-center gap-2 text-lg font-bold mb-2">
          <FaLeaf /> Food Awareness
        </div>
        <p className="text-primary-100 text-sm">
          Educational food-awareness and nutrition-consulting platform. Not a substitute for
          professional medical diagnosis or treatment.
        </p>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Explore</h4>
        <ul className="space-y-1 text-sm text-primary-100">
          <li><Link to="/food-safety" className="hover:underline">Food Safety</Link></li>
          <li><Link to="/nutrition-guide" className="hover:underline">Nutrition Guide</Link></li>
          <li><Link to="/label-reading" className="hover:underline">Label Reading</Link></li>
          <li><Link to="/food-waste" className="hover:underline">Food Waste Reduction</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Disclaimer</h4>
        <p className="text-primary-100 text-sm">
          If you have a diagnosed medical condition, allergy, or are pregnant, please discuss food
          choices with a qualified healthcare professional.
        </p>
      </div>
    </div>
    <div className="text-center text-xs text-primary-200 py-3 border-t border-primary-600">
      © {new Date().getFullYear()} Food Awareness. Built for educational purposes.
    </div>
  </footer>
);

export default Footer;
