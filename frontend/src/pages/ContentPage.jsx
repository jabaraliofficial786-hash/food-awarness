import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getContentBySlug } from "../services/contentService";
import { CONTENT_PAGES_FALLBACK } from "../data/contentPagesData";
import LoadingSpinner from "../components/LoadingSpinner";
import { handleImageError, resolveImageUrl } from "../utils/imageFallback";

// Shared rich template for the 4 educational pages: food-safety, nutrition-guide,
// label-reading, food-waste. Combines live /api/content/:slug data with built-in guides.
const ContentPage = ({ slug }) => {
  const fallback = CONTENT_PAGES_FALLBACK[slug] || null;
  const [content, setContent] = useState(fallback);
  const [loading, setLoading] = useState(!fallback);

  useEffect(() => {
    let cancelled = false;
    const base = CONTENT_PAGES_FALLBACK[slug] || null;
    setContent(base);
    if (!base) setLoading(true);

    getContentBySlug(slug)
      .then((apiData) => {
        if (cancelled || !apiData) return;
        // Merge backend-managed title/intro/sections with frontend reference guides & local image fallbacks
        setContent({
          ...(base || {}),
          ...apiData,
          heroImage: apiData.heroImage || base?.heroImage || "",
          sections:
            Array.isArray(apiData.sections) && apiData.sections.length > 0
              ? apiData.sections.map((s, idx) => ({
                  ...s,
                  image: s.image || base?.sections?.[idx]?.image || "",
                }))
              : base?.sections || [],
        });
      })
      .catch(() => {
        if (!cancelled && base) setContent(base);
      })
      .finally(() => !cancelled && setLoading(false));

    return () => { cancelled = true; };
  }, [slug]);

  if (loading && !content) return <LoadingSpinner label="Loading page..." />;

  const page = content || fallback;
  if (!page) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Content Page Not Found</h1>
        <p className="text-gray-500 mb-6">The requested educational topic could not be located.</p>
        <Link to="/" className="px-5 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gray-900">
        <img
          src={resolveImageUrl(page.heroImage)}
          alt={page.title}
          onError={handleImageError}
          className="w-full h-64 md:h-80 object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30 flex items-center">
          <div className="max-w-5xl mx-auto px-4 w-full">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary-100 bg-primary-700/80 px-3 py-1 rounded-full mb-3">
              Food Awareness Guide
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white">{page.title}</h1>
            <p className="text-primary-50 mt-2 max-w-2xl text-base md:text-lg">{page.intro}</p>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      {page.highlights && page.highlights.length > 0 && (
        <section className="max-w-5xl mx-auto px-4 -mt-8 relative z-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {page.highlights.map((h) => (
              <div key={h.title} className="bg-white rounded-xl shadow-sm border border-primary-100 p-4">
                <h2 className="font-bold text-primary-700 text-sm mb-1">{h.title}</h2>
                <p className="text-xs text-gray-600 leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Detailed Topic Sections */}
      <section className="max-w-5xl mx-auto px-4 py-12 space-y-10">
        {page.sections.map((s, i) => (
          <div
            key={s.heading}
            className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden grid md:grid-cols-2 gap-0 items-center`}
          >
            <div className={i % 2 === 1 ? "md:order-2" : ""}>
              <img
                src={resolveImageUrl(s.image)}
                alt={s.heading}
                onError={handleImageError}
                className="w-full h-60 md:h-64 object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-3">{s.heading}</h2>
              <p className="text-gray-600 leading-relaxed text-sm md:text-base">{s.body}</p>
            </div>
          </div>
        ))}

        {/* Quick Reference Table (Food Safety, Nutrition Guide, Food Waste) */}
        {page.referenceRows && page.referenceRows.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="bg-primary-50 px-6 py-4 border-b border-primary-100">
              <h2 className="text-lg font-bold text-primary-800">{page.referenceTitle}</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-6 py-3 font-semibold">Topic / Food</th>
                    <th className="px-6 py-3 font-semibold">Recommended Target</th>
                    <th className="px-6 py-3 font-semibold">Practical Guidance</th>
                  </tr>
                </thead>
                <tbody>
                  {page.referenceRows.map((row) => (
                    <tr key={row.item} className="border-t border-gray-100">
                      <td className="px-6 py-3.5 font-medium text-gray-800">{row.item}</td>
                      <td className="px-6 py-3.5 text-primary-700 font-semibold">{row.target}</td>
                      <td className="px-6 py-3.5 text-gray-600">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Label Reading Side-by-Side Comparison Examples */}
        {page.labelExamples && page.labelExamples.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Practical Label Reading Examples</h2>
            {page.labelExamples.map((ex) => (
              <div key={ex.title} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">{ex.title}</h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="rounded-xl border border-primary-200 bg-primary-50/60 p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-primary-800">{ex.better.name}</span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary-600 text-white">
                        Better Everyday Choice
                      </span>
                    </div>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Calories:</span> {ex.better.calories}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Sugar:</span> {ex.better.sugar}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Fat:</span> {ex.better.fat}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Protein &amp; Fiber:</span> {ex.better.protein}</p>
                    <p className="text-xs text-gray-600"><span className="font-semibold">Ingredients:</span> {ex.better.ingredients}</p>
                    <p className="text-xs font-medium text-primary-800 pt-1">{ex.better.verdict}</p>
                  </div>

                  <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-5 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-amber-900">{ex.limit.name}</span>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-600 text-white">
                        Enjoy Occasionally
                      </span>
                    </div>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Calories:</span> {ex.limit.calories}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Sugar:</span> {ex.limit.sugar}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Fat:</span> {ex.limit.fat}</p>
                    <p className="text-sm text-gray-700"><span className="font-semibold">Protein &amp; Fiber:</span> {ex.limit.protein}</p>
                    <p className="text-xs text-gray-600"><span className="font-semibold">Ingredients:</span> {ex.limit.ingredients}</p>
                    <p className="text-xs font-medium text-amber-900 pt-1">{ex.limit.verdict}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Next Steps CTA */}
        <div className="bg-white rounded-2xl border border-primary-100 p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <h3 className="font-bold text-gray-800">Want personalized food-awareness guidance?</h3>
            <p className="text-sm text-gray-500">Explore our 50-item food library or request a free consultation with an adviser.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/foods" className="px-4 py-2.5 border border-primary-200 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-50">
              Browse Foods
            </Link>
            <Link to="/consultation" className="px-4 py-2.5 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700">
              Get Free Consultation
            </Link>
          </div>
        </div>

        <div className="bg-primary-50 text-primary-800 text-sm rounded-xl p-5">
          General food-awareness and educational information only. Individual needs may vary —
          if you have a diagnosed medical condition, allergy, or are pregnant, please discuss
          food choices with a qualified healthcare professional.
        </div>
      </section>
    </div>
  );
};

export default ContentPage;
