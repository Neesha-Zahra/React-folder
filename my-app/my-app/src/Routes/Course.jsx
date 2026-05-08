import { useState } from "react";

const allCourses = [
  { id: 1, badge: "FRONTEND", name: "HTML & CSS Basics", lessons: "8 lessons · 4 weeks", price: "Rs. 2,500", emoji: "🌐", bg: "bg-pink-50" },
  { id: 2, badge: "JAVASCRIPT", name: "JS DOM & Arrays", lessons: "12 lessons · 5 weeks", price: "Rs. 3,500", emoji: "⚡", bg: "bg-blue-50" },
  { id: 3, badge: "REACTJS", name: "React + Tailwind", lessons: "15 lessons · 6 weeks", price: "Rs. 5,000", emoji: "⚛️", bg: "bg-green-50" },
  { id: 4, badge: "FRONTEND", name: "Advanced CSS", lessons: "10 lessons · 3 weeks", price: "Rs. 2,000", emoji: "🎨", bg: "bg-pink-50" },
];

const filters = ["All", "FRONTEND", "JAVASCRIPT", "REACTJS"];

function Course() {
  const [active, setActive] = useState("All");

  const filtered = active === "All"
    ? allCourses
    : allCourses.filter((c) => c.badge === active);

  return (
    <div className="bg-gray-50 px-10 py-12">
      <h2 className="text-3xl font-bold mb-6">All Courses</h2>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-8">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`px-4 py-2 rounded-lg font-medium border ${
              active === f
                ? "bg-black text-white border-black"
                : "bg-white text-gray-600 border-gray-200 hover:border-black"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4 ">
        {filtered.map((c) => (
          <div key={c.id} className="bg-white rounded-2xl overflow-hidden border border-gray-200">
            <div className={`${c.bg} h-40 flex items-center justify-center text-5xl`}>
              {c.emoji}
            </div>
            <div className="p-5">
              <p className="text-xs text-gray-400 font-semibold tracking-widest mb-1">{c.badge}</p>
              <p className="text-lg font-bold mb-1">{c.name}</p>
              <p className="text-sm text-gray-400 mb-4">{c.lessons}</p>
              <div className="flex justify-between items-center">
                <p className="text-xl font-bold">{c.price}</p>
                <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Course;