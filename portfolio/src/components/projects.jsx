const projects = [
  {
    title: "Placement Management System",
    description: "Web application managing student data, recruiters, and placement metrics efficiently.",
    tech: ["HTML", "CSS", "JavaScript", "MySQL"],
    github: "#",
  },
  {
    title: "Movie Ticket Booking Application",
    description: "Console-based application demonstrating Object-Oriented Programming principles.",
    tech: ["Core Java", "OOP", "Data Structures"],
    github: "#",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((p, idx) => (
            <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold mb-2 text-gray-800">{p.title}</h3>
              <p className="text-gray-600 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {p.tech.map((t, i) => (
                  <span key={i} className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full font-medium">
                    {t}
                  </span>
                ))}
              </div>
              <a href={p.github} className="text-blue-600 font-semibold hover:underline">
                View Code →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}