const team = [
  { id: 1, initials: "SA", name: "Sara Ahmed", role: "Lead Instructor", skill: "React · Tailwind" },
  { id: 2, initials: "MK", name: "Mohsin Khan", role: "JS Instructor", skill: "JavaScript · Node" },
  { id: 3, initials: "FA", name: "Fatima Ali", role: "Frontend Dev", skill: "HTML · CSS" },
  { id: 4, initials: "UH", name: "Umar Hassan", role: "Mentor", skill: "React · Node" },
];

const values = [
  { emoji: "🎯", title: "Project-Based", desc: "Every concept backed by a real task" },
  { emoji: "🚀", title: "Modern Stack", desc: "React, Vite, Tailwind, Vercel" },
  { emoji: "📜", title: "Certified", desc: "Certificate on course completion" },
  { emoji: "💬", title: "Mentorship", desc: "Ongoing support after class" },
];

function About() {
  return (
    <div className="bg-gray-50 px-10 py-12">

      {/* Team */}
      <h2 className="text-3xl font-bold mb-6">Meet the Team</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
        {team.map((t) => (
          <div key={t.id} className="bg-gray-200 rounded-2xl p-6 border border-gray-400 text-center">
            <div className="w-14 h-14 rounded-full bg-orange-100 text-orange-600 font-bold text-lg flex items-center justify-center mx-auto mb-3">
              {t.initials}
            </div>
            <p className="font-bold">{t.name}</p>
            <p className="text-gray-400 text-sm">{t.role}</p>
            <span className="text-xs bg-white text-gray-600 px-2 py-1 rounded mt-2 inline-block">{t.skill}</span>
          </div>
        ))}
      </div>

      {/* Values */}
      <h2 className="text-3xl font-bold mb-6">Why Students Choose Us</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {values.map((v) => (
          <div key={v.title} className="bg-gray-200 rounded-2xl p-6 border border-gray-400 text-center">
            <div className="text-3xl mb-3">{v.emoji}</div>
            <p className="font-bold mb-1">{v.title}</p>
            <p className="text-gray-400 text-sm">{v.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default About;