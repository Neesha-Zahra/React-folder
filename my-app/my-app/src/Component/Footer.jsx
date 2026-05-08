function Footer() {
  return (
    <footer className="bg-black text-white px-10 py-6 flex justify-between items-center flex-col md:flex-row">
      <h2 className="text-xl font-bold">
        Edu<span className="text-orange-500">React</span>
      </h2>
      <p className="text-gray-400 text-sm">© 2025 Tecstem Technologies. All rights reserved.</p>
      <div className="flex gap-4 text-sm text-gray-400">
        <a href="#" className="hover:text-white">Privacy</a>
        <a href="#" className="hover:text-white">Terms</a>
        <a href="#" className="hover:text-white">Contact</a>
      </div>
    </footer>
  );
}

export default Footer;