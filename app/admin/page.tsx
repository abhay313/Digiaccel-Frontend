// Admin dashboard with navigation to question and test management
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function AdminPage() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else if (!isAdmin) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, isAdmin, router]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 to-blue-50">
      <nav className="bg-white shadow-lg border-b-2 border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <span className="text-2xl mr-2">👨‍💼</span>
              <h1 className="text-2xl font-bold bg-linear-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text">
                Admin Dashboard
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-2 text-gray-700 hover:text-purple-600 font-medium transition"
              >
                <span>🏠</span> User Dashboard
              </Link>
              <span className="text-gray-600 bg-gray-100 px-3 py-1 rounded-full text-sm">
                {user?.name}
              </span>
              <button
                onClick={logout}
                className="px-4 py-2 bg-linear-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 font-semibold transition shadow-md"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, Admin! 👋
          </h2>
          <p className="text-gray-600 text-lg">
            Manage questions and view test analytics
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link
            href="/admin/questions"
            className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden border-2 border-transparent hover:border-purple-300"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl">📝</span>
                <div className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
                  Manage
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition">
                Question Bank
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                Create, edit, and delete questions from your database
              </p>
              <div className="flex items-center text-purple-600 font-semibold group-hover:gap-3 transition-all gap-2">
                <span>Manage Questions</span>
                <span className="transform group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/admin/tests"
            className="group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 overflow-hidden border-2 border-transparent hover:border-blue-300"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-5xl">📊</span>
                <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
                  Analytics
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition">
                Test Results
              </h3>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                View all test submissions and performance analytics
              </p>
              <div className="flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all gap-2">
                <span>View Tests</span>
                <span className="transform group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="text-2xl">💡</span>
            Admin Quick Guide
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-purple-700 mb-2">
                Question Management
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Create new questions with difficulty levels 1-10</li>
                <li>• Edit existing questions and answer options</li>
                <li>• Delete outdated or incorrect questions</li>
                <li>• Organize questions by subject and difficulty</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-blue-700 mb-2">
                Test Analytics
              </h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• View all completed tests and scores</li>
                <li>• Track difficulty progression per test</li>
                <li>• Monitor student performance</li>
                <li>• Export test data for analysis</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
