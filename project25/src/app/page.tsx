import Image from 'next/image'
import React from 'react'

const Home = () => {
  return (
    <div className="bg-white text-gray-900">
      {/* HERO SECTION */}
      <section className="min-h-screen bg-gradient-to-br from-indigo-900 via-blue-900 to-purple-900 text-white flex items-center">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
          {/* Text Section */}
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Build Beautiful, Fast Websites with Next.js & Tailwind
            </h1>
            <p className="text-lg text-gray-200 mb-8">
              Modern web development stack for creating professional, scalable websites and apps. Fast, clean, and responsive.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-indigo-800 font-semibold rounded-md hover:bg-gray-100 transition"
            >
              Start Now
            </a>
          </div>

          {/* Image Section */}
          <div className="relative w-full h-72 md:h-96 rounded-xl overflow-hidden shadow-2xl">
            <Image
              src="/web.jpg"
              alt="Website preview"
              layout="fill"
              objectFit="cover"
              className="rounded-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 bg-gray-100 text-gray-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose This Stack?</h2>
          <p className="text-gray-600 text-lg mb-12 max-w-2xl mx-auto">
            This modern setup gives you everything you need to build production-ready websites quickly and beautifully.
          </p>
          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-6 bg-white border rounded-xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">⚡ Super Fast</h3>
              <p className="text-gray-600">
                Built with Next.js 15 — server components, edge-ready, and lightning-fast loading.
              </p>
            </div>
            <div className="p-6 bg-white border rounded-xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🎯 Easy Styling</h3>
              <p className="text-gray-600">
                Tailwind CSS gives you utility-first styling to design pixel-perfect UIs effortlessly.
              </p>
            </div>
            <div className="p-6 bg-white border rounded-xl shadow-md hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🛠️ Typed & Clean</h3>
              <p className="text-gray-600">
                TypeScript + modern project structure = clean code, fewer bugs, and better teamwork.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
