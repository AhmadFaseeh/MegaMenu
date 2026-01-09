import { Navbar } from "@/components/navbar/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 pt-24">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight leading-tight mb-6">
            The hospitality platform that <span className="text-purple-600">guests love.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 text-pretty">
            Enhance your guest experience, streamline operations, and increase revenue with our all-in-one platform.
          </p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-4 bg-purple-600 text-white rounded-xl font-semibold text-lg hover:bg-purple-700 transition shadow-lg shadow-purple-200">
              Start your free trial
            </button>
            <button className="px-8 py-4 bg-white text-gray-900 border border-gray-200 rounded-xl font-semibold text-lg hover:bg-gray-50 transition">
              Book a demo
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
