// src/components/Skills.jsx
const skills = {
  Programming: ["Java", "SQL", "HTML", "CSS", "JavaScript", "Python (Basics)"],
  "Core Concepts": ["Object-Oriented Programming (OOP)", "Data Structures", "Algorithms", "DBMS"],
  Tools: ["Git", "GitHub", "VS Code", "IntelliJ IDEA", "MySQL"]
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Technical Skills</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="p-6 rounded-xl border border-gray-200 bg-gray-50">
              <h3 className="text-lg font-bold text-gray-800 mb-4">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span key={skill} className="bg-white text-gray-700 border border-gray-200 text-sm px-3 py-1 rounded-md font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}