"use client";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="text-center">
        {/* Big 404 */}
        <h1 className="text-7xl md:text-9xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-600 animate-pulse">
          404
        </h1>

        {/* Message */}
        <h2 className="mt-4 text-2xl md:text-3xl font-semibold">
          Oops! Page Not Found
        </h2>

        <p className="mt-2 text-gray-400 max-w-md mx-auto">
          The page you're looking for doesn’t exist or has been moved.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-center gap-4 flex-wrap">
          <Link
            href="/"
            className="px-6 py-2 bg-linear-to-r from-purple-500 to-pink-500 rounded-lg shadow hover:opacity-90 transition"
          >
            Go Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="px-6 py-2 border border-gray-600 rounded-lg hover:bg-gray-800 transition"
          >
            Go Back
          </button>
        </div>

        {/* Decorative Glow */}
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
}
