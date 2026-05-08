import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex flex-col md:flex-row justify-between items-center px-10 py-4 bg-white border-gray-200">
      <h1 className="text-2xl font-bold">
        <span className="text-black">Edu</span>
        <span className="text-orange-500">React</span>
      </h1>
      <div className="flex flex-wrap justify-center gap-8">
        <Link to="/" className="text-gray-600 hover:text-orange-500">Home</Link>
        <Link to="/courses" className="text-gray-600 hover:text-orange-500">Courses</Link>
        <Link to="/about" className="text-gray-600 hover:text-orange-500">About</Link>
        <Link to="/contact" className="text-gray-600 hover:text-orange-500">Contact</Link>
      </div>
      <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-orange-500">
        Get Started
      </button>
    </nav>
  );
}

export default Navbar;
