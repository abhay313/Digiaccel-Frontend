// Admin questions management page with list, edit, and delete functionality
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import Link from "next/link";

interface Question {
  _id: string;
  questionText: string;
  difficulty: number;
  weight: number;
  correctAnswer: string;
}

export default function QuestionsPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login");
    } else {
      loadQuestions();
    }
  }, [isAuthenticated, isAdmin, router]);

  const loadQuestions = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiService.getQuestions();
      setQuestions(data);
    } catch (err: unknown) {
      setError((err as Error).message || "Failed to load questions");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this question?")) return;

    try {
      await apiService.deleteQuestion(id);
      setQuestions(questions.filter((q) => q._id !== id));
    } catch (err: unknown) {
      alert((err as Error).message || "Failed to delete question");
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
                <span>📝</span> Questions
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-linear-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text mb-2">
              Question Bank
            </h1>
            <p className="text-gray-600 text-lg">
              Manage all questions for adaptive testing
            </p>
          </div>
          <Link
            href="/admin/questions/create"
            className="px-6 py-3 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl hover:from-green-600 hover:to-green-700 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
          >
            <span className="text-xl">➕</span> Create Question
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-6 rounded-xl mb-6 shadow-md">
            <div className="flex items-center gap-3">
              <span className="text-2xl">⚠️</span>
              <div>
                <p className="font-semibold">Error</p>
                <p>{error}</p>
              </div>
            </div>
          </div>
        )}

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
            <p className="text-2xl font-semibold text-gray-700">
              Loading questions...
            </p>
          </div>
        ) : (
          <div className="bg-white shadow-xl rounded-2xl overflow-hidden border-2 border-purple-100">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-linear-to-r from-purple-600 to-blue-600">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Question Text
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Difficulty
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Weight
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Correct Answer
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-white uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {questions.map((question, index) => (
                    <tr
                      key={question._id}
                      className={`hover:bg-purple-50 transition-colors ${index % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                    >
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 max-w-md">
                        {question.questionText}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${
                            question.difficulty <= 3
                              ? "bg-green-100 text-green-800"
                              : question.difficulty <= 6
                                ? "bg-yellow-100 text-yellow-800"
                                : "bg-red-100 text-red-800"
                          }`}
                        >
                          Level {question.difficulty}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-700">
                        {question.weight}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-100 text-blue-800 font-semibold">
                          {question.correctAnswer}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm space-x-3">
                        <Link
                          href={`/admin/questions/edit/${question._id}`}
                          className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold hover:underline"
                        >
                          ✏️ Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(question._id)}
                          className="inline-flex items-center gap-1 text-red-600 hover:text-red-800 font-semibold hover:underline"
                        >
                          🗑️ Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {questions.length === 0 && (
                <div className="text-center py-16">
                  <span className="text-6xl mb-4 block">📝</span>
                  <p className="text-xl font-semibold text-gray-700 mb-2">
                    No questions found
                  </p>
                  <p className="text-gray-500 mb-6">
                    Create your first question to get started
                  </p>
                  <Link
                    href="/admin/questions/create"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-semibold shadow-lg"
                  >
                    <span>➕</span> Create Question
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
