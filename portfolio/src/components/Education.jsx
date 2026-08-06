// src/components/Education.jsx
export default function Education() {
  return (
    <section id="education" className="py-20 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Education</h2>
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-bold text-gray-900">Bachelor of Technology</h3>
            <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Expected 2027</span>
          </div>
          <p className="text-lg text-blue-600 font-medium mb-1">Artificial Intelligence & Data Science</p>
          <p className="text-gray-600 mb-4">Dhaanish Ahmed Institute of Technology</p>
          <div className="inline-block bg-gray-100 text-gray-800 text-sm font-semibold px-3 py-1 rounded">
            CGPA: 7.9
          </div>
        </div>
      </div>
    </section>
  );
}