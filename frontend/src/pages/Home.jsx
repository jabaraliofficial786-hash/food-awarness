import { Link } from "react-router-dom";
import { FaAppleAlt, FaCarrot, FaSeedling, FaShieldAlt, FaTags, FaRecycle, FaUserMd } from "react-icons/fa";
import { handleImageError } from "../utils/imageFallback";

const categories = [
  { name: "Food Safety", to: "/food-safety", icon: <FaShieldAlt />, desc: "Clean, separate, cook, and chill — the basics that keep food safe." },
  { name: "Nutrition Guide", to: "/nutrition-guide", icon: <FaSeedling />, desc: "Build balanced meals with the right mix of foods every day." },
  { name: "Label Reading", to: "/label-reading", icon: <FaTags />, desc: "Understand nutrition labels so you can compare products confidently." },
  { name: "Food Waste Reduction", to: "/food-waste", icon: <FaRecycle />, desc: "Practical habits to waste less food at home." },
];

const steps = [
  { title: "Register / Login", desc: "Create a free account in under a minute." },
  { title: "Fill Consultation Form", desc: "Tell us about your food habits and difficulties." },
  { title: "Adviser Assigned", desc: "Our team matches you with a food adviser." },
  { title: "Chat & Receive Guidance", desc: "Get general food-awareness recommendations." },
];

const Home = () => (
  <div>
    {/* Hero */}
    <section className="relative bg-gradient-to-br from-primary-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 leading-tight">
            Eat Better. <span className="text-primary-600">Live Better.</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            Understand your food. Understand your health. Make better food choices every day
            with free, general food-awareness guidance.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/consultation" className="px-6 py-3 bg-primary-600 text-white rounded-lg font-medium shadow hover:bg-primary-700">
              Get Free Consultation
            </Link>
            <Link to="/foods" className="px-6 py-3 bg-white border border-primary-200 text-primary-700 rounded-lg font-medium hover:bg-primary-50">
              Explore Food Awareness
            </Link>
          </div>
        </div>
        <img
          src="/images/home/hero.jpg"
          alt="Healthy fruits and vegetables"
          onError={handleImageError}
          className="rounded-2xl shadow-lg w-full h-72 md:h-96 object-cover"
        />
      </div>
    </section>

    {/* Why food awareness matters */}
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-3">Why Food Awareness Matters</h2>
      <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10">
        Healthy eating, balanced diets, food quality, portion control, hydration, and food
        safety all work together to support everyday wellbeing.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((c) => (
          <Link key={c.name} to={c.to} className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition p-6 text-center">
            <div className="text-3xl text-primary-600 mb-3 flex justify-center">{c.icon}</div>
            <h3 className="font-semibold text-gray-800 mb-1">{c.name}</h3>
            <p className="text-sm text-gray-500">{c.desc}</p>
          </Link>
        ))}
      </div>
    </section>

    {/* Healthy foods */}
    <section className="bg-primary-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-10">Healthy Food Categories</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <FaAppleAlt />, title: "Fruits", category: "Fruits", img: "/images/home/fruits.jpg" },
            { icon: <FaCarrot />, title: "Vegetables", category: "Vegetables", img: "/images/home/vegetables.jpg" },
            { icon: <FaSeedling />, title: "Whole Grains", category: "Grains", img: "/images/home/whole-grains.jpg" },
            { icon: <FaSeedling />, title: "Protein-Rich Foods", category: "Protein", img: "/images/home/protein.jpg" },
          ].map((c) => (
            <Link
              key={c.title}
              to={`/foods?category=${encodeURIComponent(c.category)}`}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition group"
            >
              <img src={c.img} alt={c.title} onError={handleImageError} className="h-36 w-full object-cover group-hover:scale-105 transition duration-300" />
              <div className="p-4 flex items-center gap-2">
                <span className="text-primary-600">{c.icon}</span>
                <span className="font-medium text-gray-700">{c.title}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/foods" className="text-primary-700 font-medium underline">See all foods →</Link>
        </div>
      </div>
    </section>

    {/* How consulting works */}
    <section className="max-w-7xl mx-auto px-4 py-16">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-10">How Free Consulting Works</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={s.title} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 relative">
            <div className="h-9 w-9 rounded-full bg-primary-600 text-white flex items-center justify-center font-bold mb-3">
              {i + 1}
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">{s.title}</h3>
            <p className="text-sm text-gray-500">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Why choose us + CTA */}
    <section className="bg-primary-700 text-white py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <FaUserMd className="text-4xl mx-auto mb-4 text-primary-100" />
        <h2 className="text-2xl md:text-3xl font-bold mb-3">Why Choose Us?</h2>
        <p className="text-primary-100 mb-8">
          General food-awareness guidance, matched advisers, and a simple dashboard to track
          your consultation — completely free to get started.
        </p>
        <Link to="/consultation" className="px-8 py-3 bg-white text-primary-700 rounded-lg font-semibold shadow hover:bg-primary-50">
          Get Free Consultation
        </Link>
        <p className="text-xs text-primary-200 mt-4 max-w-xl mx-auto">
          This platform provides general food-awareness and educational information. It is not
          a substitute for professional medical diagnosis or treatment.
        </p>
      </div>
    </section>
  </div>
);

export default Home;
