// src/components/Certificates.jsx
const certifications = [
  { name: "Java Bootcamp", issuer: "Technical Certification" },
  { name: "SQL (Basic)", issuer: "Database Fundamentals" },
  { name: "Web Application Development", issuer: "Frontend Development" },
  { name: "Streamlit Workshop", issuer: "Data Science Tools" },
  { name: "R-Talks", issuer: "Public Speaking & Communication" },
];

export default function Certificates() {
  return (
    <section id="certifications" className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Certifications</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="p-6 border border-gray-200 rounded-xl bg-gray-50 hover:border-blue-500 transition-colors">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{cert.name}</h3>
              <p className="text-sm text-gray-500">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}