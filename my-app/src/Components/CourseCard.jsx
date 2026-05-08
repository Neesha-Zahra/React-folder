function CourseCard({ title, desc, duration, btn }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 w-56 shadow-md hover:-translate-y-2 transition-transform duration-300">
      <h3 className="text-lg font-bold text-[#1a1a2e] mb-2">{title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{desc}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-[#e94560] font-semibold">{duration}</span>
        <button className="bg-[#1a1a2e] text-white text-xs px-4 py-2 rounded-md font-semibold hover:bg-[#e94560] transition">
          {btn}
        </button>
      </div>
    </div>
  )
}

export default CourseCard