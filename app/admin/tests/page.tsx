// Admin tests page for viewing test sessions and results
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AdminTestsPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();
  const [testId, setTestId] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login");
    }
  }, [isAuthenticated, isAdmin, router]);

  const handleViewTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (testId.trim()) {
      router.push(`/admin/tests/${testId.trim()}`);
    }
  };

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-blue-50 to-indigo-50">
      <nav className="bg-white shadow-lg border-b-2 border-purple-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link
                href="/admin"
                className="text-xl font-bold text-purple-600 hover:text-purple-700 transition"
              >
                👨‍💼 Admin Dashboard
              </Link>
              <span className="mx-3 text-gray-300">/</span>
              <span className="text-gray-700 font-semibold flex items-center gap-2">
                <span>📊</span> Test Results
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text mb-2">
            View Test Results
          </h1>
          <p className="text-gray-600 text-lg">
            Enter a test ID to view detailed results and analytics
          </p>
        </div>

        <div className="bg-white shadow-2xl rounded-2xl p-8 border-2 border-purple-100">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl">🔍</span>
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Search for Test
              </h2>
              <p className="text-sm text-gray-600">
                Enter the unique test ID to view complete results
              </p>
            </div>
          </div>

          <form onSubmit={handleViewTest} className="space-y-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                <span className="text-lg">🆔</span> Test ID
              </label>
              <input
                type="text"
                value={testId}
                onChange={(e) => setTestId(e.target.value)}
                placeholder="e.g., test-1234567890"
                className="w-full px-4 py-4 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-gray-900 font-medium text-lg"
              />
              <p className="text-sm text-gray-500 mt-2">
                💡 Tip: Test IDs usually start with &quot;test-&quot; followed
                by a timestamp
              </p>
            </div>

            <button
              type="submit"
              disabled={!testId.trim()}
              className="w-full py-4 px-6 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:from-gray-400 disabled:to-gray-500"
            >
              {testId.trim() ? "🔍 View Test Results" : "⚠️ Enter Test ID"}
            </button>
          </form>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-xl">
          <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <span>💡</span> How to Find Test IDs
          </h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li className="flex items-start gap-2">
              <span className="mt-1">1.</span>
              <span>
                Ask students to share their test ID from the test completion
                screen
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">2.</span>
              <span>
                Check your MongoDB database in the &quot;tests&quot; collection
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">3.</span>
              <span>
                Test IDs are automatically generated when a student starts a
                test
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1">4.</span>
              <span>Format: test-[timestamp] (e.g., test-1234567890)</span>
            </li>
          </ul>
        </div>

        <div className="mt-8 bg-linear-to-r from-purple-100 to-blue-100 border-2 border-purple-200 p-6 rounded-xl">
          <h3 className="font-bold text-purple-900 mb-3 flex items-center gap-2">
            <span>📊</span> What You&apos;ll See
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-purple-900">
            <div className="flex items-start gap-2">
              <span>✅</span>
              <span>
                Complete answer history with correct/incorrect indicators
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span>📈</span>
              <span>Difficulty progression throughout the test</span>
            </div>
            <div className="flex items-start gap-2">
              <span>🎯</span>
              <span>Final score and accuracy percentage</span>
            </div>
            <div className="flex items-start gap-2">
              <span>👤</span>
              <span>Student information and performance stats</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
