// Admin page for creating new test questions with validation
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import Link from "next/link";

export default function CreateQuestionPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();
  const [formData, setFormData] = useState({
    questionText: "",
    options: ["", "", "", ""],
    correctAnswer: "",
    difficulty: 5,
    weight: 1,
    subject: "Mathematics",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login");
    }
  }, [isAuthenticated, isAdmin, router]);

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiService.createQuestion(formData);
      router.push("/admin/questions");
    } catch (err: unknown) {
      setError((err as Error).message || "Failed to create question");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-blue-50 to-indigo-50">
      <nav className="bg-white shadow-lg border-b-2 border-purple-100 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              href="/admin"
              className="text-xl font-bold text-purple-600 hover:text-purple-700 transition"
            >
              👨‍💼 Admin Dashboard
            </Link>
            <span className="mx-3 text-gray-300">/</span>
            <Link
              href="/admin/questions"
              className="text-gray-600 hover:text-purple-600 font-semibold transition"
            >
              📝 Questions
            </Link>
            <span className="mx-3 text-gray-300">/</span>
            <span className="text-gray-700 font-semibold">➕ Create</span>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text mb-2">
            Create New Question
          </h1>
          <p className="text-gray-600 text-lg">
            Add a new question to your question bank
          </p>
        </div>

        <div className="bg-white shadow-2xl rounded-2xl p-8 border-2 border-purple-100">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-6 rounded-xl shadow-md">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="font-semibold">Error Creating Question</p>
                    <p>{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                <span className="text-lg">❓</span> Question Text
              </label>
              <input
                type="text"
                required
                value={formData.questionText}
                onChange={(e) =>
                  setFormData({ ...formData, questionText: e.target.value })
                }
                placeholder="e.g., What is 5 + 3?"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-gray-900 font-medium"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-3">
                <span className="text-lg">📋</span> Answer Options (4 required)
              </label>
              {formData.options.map((option, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="text-gray-600 font-bold text-lg w-8">
                    {String.fromCharCode(65 + index)}.
                  </span>
                  <input
                    type="text"
                    required
                    placeholder={`Option ${String.fromCharCode(65 + index)}`}
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all text-gray-900 font-medium"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                <span className="text-lg">✅</span> Correct Answer
              </label>
              <input
                type="text"
                required
                value={formData.correctAnswer}
                onChange={(e) =>
                  setFormData({ ...formData, correctAnswer: e.target.value })
                }
                placeholder="Enter the correct answer exactly as shown in options"
                className="w-full px-4 py-3 border-2 border-green-300 rounded-xl focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all text-gray-900 font-medium bg-green-50"
              />
              <p className="text-sm text-gray-600 mt-1">
                ⚠️ Must match one of the options exactly
              </p>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                <span className="text-lg">📚</span> Subject
              </label>
              <select
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-gray-900 font-medium"
              >
                <option value="Mathematics">Mathematics</option>
                <option value="Addition">Addition</option>
                <option value="Subtraction">Subtraction</option>
                <option value="Multiplication">Multiplication</option>
                <option value="Division">Division</option>
                <option value="Science">Science</option>
                <option value="English">English</option>
                <option value="General Knowledge">General Knowledge</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                  <span className="text-lg">📊</span> Difficulty Level (1-10)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="10"
                  value={formData.difficulty}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      difficulty: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-gray-900 font-medium"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>1 = Very Easy</span>
                  <span>10 = Very Hard</span>
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-bold text-gray-800 mb-2">
                  <span className="text-lg">⚖️</span> Weight
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={formData.weight}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      weight: parseInt(e.target.value),
                    })
                  }
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition-all text-gray-900 font-medium"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Higher weight = more points
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-4 px-6 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    Creating...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    ✅ Create Question
                  </span>
                )}
              </button>
              <Link
                href="/admin/questions"
                className="flex-1 py-4 px-6 bg-gray-200 text-gray-800 rounded-xl hover:bg-gray-300 font-bold text-lg text-center shadow-md hover:shadow-lg transition-all"
              >
                ❌ Cancel
              </Link>
            </div>
          </form>
        </div>

        <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-xl">
          <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
            <span>💡</span> Tips for Creating Good Questions
          </h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>
              • Make sure the correct answer matches exactly one of the four
              options
            </li>
            <li>
              • Set appropriate difficulty levels to ensure adaptive testing
              works well
            </li>
            <li>• Use clear and concise question text</li>
            <li>• All four options should be plausible answers</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
