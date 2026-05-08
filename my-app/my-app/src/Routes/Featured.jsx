
const courses = [
  { id: 1, emoji: "🌐", bg: "bg-pink-100", badge: "FRONTEND", name: "HTML & CSS Basics", lessons: "8 lessons · 4 weeks", price: "Rs. 2,500" },
  { id: 2, emoji: "⚡", bg: "bg-blue-100", badge: "JAVASCRIPT", name: "JS DOM & Arrays", lessons: "12 lessons · 5 weeks", price: "Rs. 3,500" },
  { id: 3, emoji: "⚛️", bg: "bg-green-100", badge: "REACTJS", name: "React + Tailwind", lessons: "15 lessons · 6 weeks", price: "Rs. 5,000" },
];

const features = [
  { id: 1, emoji: "🎯", bg: "bg-red-50", title: "Task-Based Learning", desc: "Learn by building real projects from day one" },
  { id: 2, emoji: "💬", bg: "bg-blue-50", title: "Live Sessions", desc: "Interactive classes with your instructor" },
  { id: 3, emoji: "📄", bg: "bg-green-50", title: "Handouts", desc: "PDF notes after every session" },
  { id: 4, emoji: "🏆", bg: "bg-purple-50", title: "Certificate", desc: "Earn a certificate on completion" },
];

function Featured() {
  return (
    <div className="bg-gray-50 px-10 py-12">

      {/* Heading */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-900">Featured Courses</h2>
        <a href="#" className="text-orange-500 font-medium hover:underline">See all →</a>
      </div>

      {/* Course Cards */}
      <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {courses.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl overflow-hidden border border-gray-300">
            <div className={`${c.bg} h-40 flex items-center justify-center text-5xl`}>
              {c.emoji}
            </div>
            <div className="p-5">
              <p className="text-xs text-gray-400 font-semibold tracking-widest mb-1">{c.badge}</p>
              <p className="text-lg font-bold text-gray-900 mb-1">{c.name}</p>
              <p className="text-sm text-gray-400 mb-4">{c.lessons}</p>
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold text-gray-900">{c.price}</p>
                <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {features.map((f) => (
          <div key={f.id} className="bg-gray-100 rounded-2xl p-6 border border-gray-300 text-center">
            <div className={`${f.bg} w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
              {f.emoji}
            </div>
            <p className="font-bold text-gray-900 mb-2">{f.title}</p>
            <p className="text-gray-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Featured;