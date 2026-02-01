"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useEffect } from "react";

export default function TestPage() {
  const [testId, setTestId] = useState("");
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  const handleStartTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (testId.trim()) {
      router.push(`/test/${testId.trim()}`);
    }
  };

  const handleQuickStart = () => {
    const randomTestId = `test-${Date.now()}`;
    router.push(`/test/${randomTestId}`);
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Ready to Test Your Skills? 🎯
            </h1>
            <p className="text-gray-600 text-lg">
              Choose how you want to start your adaptive test
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                📝 Quick Start (Recommended)
              </h2>
              <p className="text-gray-600 mb-4">
                Start a new test immediately with an auto-generated ID
              </p>
              <button
                onClick={handleQuickStart}
                className="w-full py-4 px-6 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 transform hover:scale-105 transition-all shadow-lg"
              >
                🚀 Start Test Now
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-semibold">
                  OR
                </span>
              </div>
            </div>

            <div className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                🔑 Enter Custom Test ID
              </h2>
              <p className="text-gray-600 mb-4">
                Have a specific test ID? Enter it below
              </p>
              <form onSubmit={handleStartTest} className="space-y-4">
                <input
                  type="text"
                  value={testId}
                  onChange={(e) => setTestId(e.target.value)}
                  placeholder="e.g., test-12345"
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900 text-lg"
                />
                <button
                  type="submit"
                  disabled={!testId.trim()}
                  className="w-full py-3 px-6 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
                >
                  Continue with This ID
                </button>
              </form>
            </div>
          </div>

          <div className="pt-4 border-t-2 border-gray-200">
            <button
              onClick={() => router.push("/dashboard")}
              className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-semibold transition"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
