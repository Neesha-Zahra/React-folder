function Hero() {
  return (
    <>
      <section className="bg-black px-10 py-16">
        <div className="flex flex-col md:flex-row gap-10">
          <div>

            <div className="flex bg-gray-800 text-white text-sm px-4 py-2 rounded-full w-fit mb-6 border border-orange-500">
              <span>🚀</span>
              <p className="text-orange-400 ml-2">Now with React + Tailwind</p>
            </div>

            <h1 className="text-5xl font-black text-white leading-tight mb-4">
              Learn to Build <br />
              <span className="text-orange-500">Real</span> Web <br />
              Apps
            </h1>

            <p className="text-gray-400 mb-8 max-w-md">
              Master HTML, CSS, Tailwind, JavaScript and ReactJS with hands-on
              projects and real code you actually understand.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-orange-500 text-white px-7 py-3 rounded-lg font-semibold hover:bg-orange-600">
                Explore Courses
              </button>
              <button className="border border-gray-500 text-white px-7 py-3 rounded-lg font-semibold hover:bg-gray-800">
                Watch Demo
              </button>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 flex-1 content-center">

            <div className="bg-orange-900 rounded-2xl p-6">
              <p className="text-orange-500 text-4xl font-black">120+</p>
              <p className="text-gray-300 mt-1">Students enrolled</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6">
              <p className="text-white text-4xl font-black">6</p>
              <p className="text-gray-300 mt-1">Courses available</p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-6">
              <p className="text-white text-4xl font-black">98%</p>
              <p className="text-gray-300 mt-1">Completion rate</p>
            </div>

            <div className="bg-orange-900 rounded-2xl p-6">
              <p className="text-orange-500 text-4xl font-black">4.9★</p>
              <p className="text-gray-300 mt-1">Average rating</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default Hero