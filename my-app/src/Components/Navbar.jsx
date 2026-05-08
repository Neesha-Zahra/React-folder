function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-4 bg-[#1a1a2e]">
      <div className="text-2xl font-bold text-[#e94560]">EduReact</div>
      <ul className="flex gap-8 list-none">
        <li><a href="#" className="text-gray-300 text-sm hover:text-[#e94560] transition">Home</a></li>
        <li><a href="#" className="text-gray-300 text-sm hover:text-[#e94560] transition">About</a></li>
        <li><a href="#" className="text-gray-300 text-sm hover:text-[#e94560] transition">Contact</a></li>
      </ul>
    </nav>
  )
}

export default Navbar