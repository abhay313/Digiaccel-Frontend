"use client";

import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import Link from "next/link";

export default function TestInfoPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const testId = params.testId as string;

  const handleStartTest = () => {
    setLoading(true);
    router.push(`/test/${testId}/take`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white p-8 text-center">
            <div className="text-6xl mb-4">🎓</div>
            <h2 className="text-3xl font-bold mb-2">Adaptive Test</h2>
            <div className="bg-white/20 backdrop-blur-sm inline-block px-4 py-2 rounded-lg">
              <p className="text-sm font-mono">ID: {testId}</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-6">
            <div className="bg-linear-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 p-6 rounded-xl">
              <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                <span className="text-2xl">📋</span>
                Test Information
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-xl mt-0.5">🎯</span>
                  <div>
                    <p className="font-semibold">Adaptive Difficulty</p>
                    <p className="text-sm text-gray-600">
                      Questions adjust to your skill level (1-10)
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-xl mt-0.5">📊</span>
                  <div>
                    <p className="font-semibold">Maximum 10 Questions</p>
                    <p className="text-sm text-gray-600">
                      Test ends after 10 questions or 3 consecutive errors
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-xl mt-0.5">⏱️</span>
                  <div>
                    <p className="font-semibold">Take Your Time</p>
                    <p className="text-sm text-gray-600">
                      No time limit - focus on accuracy
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 text-gray-700">
                  <span className="text-xl mt-0.5">⭐</span>
                  <div>
                    <p className="font-semibold">Dynamic Scoring</p>
                    <p className="text-sm text-gray-600">
                      Higher difficulty = More points
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {isAuthenticated ? (
              <div className="space-y-4">
                <div className="bg-green-50 border-2 border-green-200 p-4 rounded-lg flex items-center gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="font-semibold text-green-900">
                      Ready to Start
                    </p>
                    <p className="text-sm text-green-700">
                      Logged in as: {user?.name}
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleStartTest}
                  disabled={loading}
                  className="w-full py-4 px-6 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-400 transform hover:scale-105 transition-all shadow-lg disabled:transform-none"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Loading...
                    </span>
                  ) : (
                    "🚀 Start Test Now"
                  )}
                </button>
                <Link
                  href="/dashboard"
                  className="block w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold text-center transition"
                >
                  ← Back to Dashboard
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-yellow-50 border-2 border-yellow-200 p-4 rounded-lg flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <p className="text-sm text-yellow-800">
                    Please login or register to start the test
                  </p>
                </div>
                <Link
                  href={`/login?redirect=/test/${testId}`}
                  className="block w-full py-4 px-6 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg text-center hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all shadow-lg"
                >
                  🔐 Login
                </Link>
                <Link
                  href={`/register?redirect=/test/${testId}`}
                  className="block w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg font-semibold text-center hover:bg-gray-200 transition"
                >
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
