function Footer() {
  return (
    <footer className="flex items-center justify-between flex-wrap gap-4 px-10 py-6 bg-[#1a1a2e]">
      <div className="text-xl font-bold text-[#e94560]">EduReact</div>
      <p className="text-xs text-gray-400">© 2025 Tecstem Technologies. All rights reserved.</p>
      <ul className="flex gap-6 list-none">
        <li><a href="#" className="text-sm text-gray-300 hover:text-[#e94560] transition">Home</a></li>
        <li><a href="#" className="text-sm text-gray-300 hover:text-[#e94560] transition">About</a></li>
        <li><a href="#" className="text-sm text-gray-300 hover:text-[#e94560] transition">Contact</a></li>
      </ul>
    </footer>
  )
}

export default Footer