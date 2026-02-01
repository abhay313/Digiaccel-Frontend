"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { apiService } from "@/lib/api";
import Link from "next/link";

interface TestResult {
  testId: string;
  status: string;
  currentDifficulty: number;
  totalQuestionsAttempted: number;
  score: number;
  consecutiveCorrectAtMaxDifficulty: number;
  user: {
    name: string;
    email: string;
    role: string;
  };
  answers: Array<{
    questionText: string;
    selectedAnswer: string;
    correctAnswer: string;
    correct: boolean;
    difficulty: number;
    weight: number;
  }>;
}

export default function TestResultPage() {
  const { isAuthenticated, isAdmin } = useAuth();
  const router = useRouter();
  const params = useParams();
  const testId = params.testId as string;

  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTestResult = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await apiService.getTestById(testId);
      setTestResult(data);
    } catch (err: unknown) {
      setError((err as Error).message || "Failed to load test result");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isAuthenticated || !isAdmin) {
      router.push("/login");
    } else {
      loadTestResult();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, isAdmin, router, testId]);

  if (!isAuthenticated || !isAdmin) {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600 mb-4"></div>
          <p className="text-2xl font-semibold text-gray-700">
            Loading test results...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br from-purple-50 via-blue-50 to-indigo-50">
        <nav className="bg-white shadow-lg border-b-2 border-purple-100 mb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <Link
                href="/admin/tests"
                className="text-xl font-bold text-purple-600 hover:text-purple-700 transition"
              >
                ← Back to Tests
              </Link>
            </div>
          </div>
        </nav>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border-l-4 border-red-500 p-8 rounded-xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">⚠️</span>
              <h2 className="text-2xl font-bold text-red-800">
                Error Loading Test
              </h2>
            </div>
            <p className="text-red-700 mb-6">{error}</p>
            <div className="space-y-2 text-sm text-red-600 mb-6">
              <p>• Make sure the test ID is correct</p>
              <p>• The test might not exist in the database</p>
              <p>• Check that you&apos;re logged in as an admin</p>
            </div>
            <Link
              href="/admin/tests"
              className="inline-block px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 font-semibold shadow-md"
            >
              ← Back to Tests
            </Link>
          </div>
        </div>
      </div>
    );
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
              <Link
                href="/admin/tests"
                className="text-gray-600 hover:text-purple-600 font-semibold transition"
              >
                📊 Tests
              </Link>
              <span className="mx-3 text-gray-300">/</span>
              <span className="text-gray-700 font-semibold">{testId}</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {testResult && (
          <div className="space-y-6">
            {/* Test Overview */}
            <div className="bg-white shadow-xl rounded-2xl p-8 border-2 border-purple-100">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-3xl font-bold bg-linear-to-r from-purple-600 to-blue-600 text-transparent bg-clip-text mb-2">
                    Test Results
                  </h1>
                  <p className="text-gray-600">
                    Complete test information and performance
                  </p>
                </div>
                <span
                  className={`px-4 py-2 rounded-xl font-bold ${
                    testResult.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-yellow-100 text-yellow-800"
                  }`}
                >
                  {testResult.status === "completed"
                    ? "✅ Completed"
                    : "⏳ " + testResult.status}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-200">
                  <p className="text-sm font-semibold text-blue-700 mb-1">
                    Test ID
                  </p>
                  <p className="text-lg font-bold text-blue-900 break-all">
                    {testResult.testId}
                  </p>
                </div>

                <div className="bg-linear-to-br from-green-50 to-green-100 p-6 rounded-xl border-2 border-green-200">
                  <p className="text-sm font-semibold text-green-700 mb-1">
                    Total Score
                  </p>
                  <p className="text-4xl font-bold text-green-900">
                    {testResult.score}
                  </p>
                </div>

                <div className="bg-linear-to-br from-purple-50 to-purple-100 p-6 rounded-xl border-2 border-purple-200">
                  <p className="text-sm font-semibold text-purple-700 mb-1">
                    Questions Attempted
                  </p>
                  <p className="text-4xl font-bold text-purple-900">
                    {testResult.totalQuestionsAttempted}
                  </p>
                </div>

                <div className="bg-linear-to-br from-orange-50 to-orange-100 p-6 rounded-xl border-2 border-orange-200">
                  <p className="text-sm font-semibold text-orange-700 mb-1">
                    Final Difficulty
                  </p>
                  <p className="text-4xl font-bold text-orange-900">
                    {testResult.currentDifficulty}/10
                  </p>
                </div>

                <div className="bg-linear-to-br from-pink-50 to-pink-100 p-6 rounded-xl border-2 border-pink-200">
                  <p className="text-sm font-semibold text-pink-700 mb-1">
                    Max Difficulty Streak
                  </p>
                  <p className="text-4xl font-bold text-pink-900">
                    {testResult.consecutiveCorrectAtMaxDifficulty}
                  </p>
                </div>

                <div className="bg-linear-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl border-2 border-indigo-200">
                  <p className="text-sm font-semibold text-indigo-700 mb-1">
                    Accuracy
                  </p>
                  <p className="text-4xl font-bold text-indigo-900">
                    {testResult.answers && testResult.answers.length > 0
                      ? Math.round(
                          (testResult.answers.filter((a) => a.correct).length /
                            testResult.answers.length) *
                            100,
                        )
                      : 0}
                    %
                  </p>
                </div>
              </div>
            </div>

            {/* User Information */}
            <div className="bg-white shadow-xl rounded-2xl p-8 border-2 border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">👤</span> Student Information
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm font-semibold text-gray-600 mb-1">
                    Name
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {testResult.user.name}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm font-semibold text-gray-600 mb-1">
                    Email
                  </p>
                  <p className="text-lg font-bold text-gray-900">
                    {testResult.user.email}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <p className="text-sm font-semibold text-gray-600 mb-1">
                    Role
                  </p>
                  <p className="text-lg font-bold text-gray-900 capitalize">
                    {testResult.user.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Answer History */}
            <div className="bg-white shadow-xl rounded-2xl p-8 border-2 border-purple-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="text-2xl">📝</span> Answer History
              </h2>

              {testResult.answers && testResult.answers.length > 0 ? (
                <div className="space-y-4">
                  {testResult.answers.map((answer, index) => (
                    <div
                      key={index}
                      className={`p-6 rounded-xl border-2 ${
                        answer.correct
                          ? "bg-green-50 border-green-300"
                          : "bg-red-50 border-red-300"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2 flex-wrap">
                            <span className="text-lg font-bold text-gray-800">
                              Question {index + 1}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-bold ${
                                answer.difficulty <= 3
                                  ? "bg-green-200 text-green-800"
                                  : answer.difficulty <= 6
                                    ? "bg-yellow-200 text-yellow-800"
                                    : "bg-red-200 text-red-800"
                              }`}
                            >
                              Difficulty: {answer.difficulty}
                            </span>
                            <span className="px-3 py-1 rounded-full text-sm font-bold bg-purple-200 text-purple-800">
                              Weight: {answer.weight}
                            </span>
                          </div>
                          <p className="text-gray-900 font-medium text-lg mb-3">
                            {answer.questionText}
                          </p>
                        </div>
                        <span className="text-3xl ml-4">
                          {answer.correct ? "✅" : "❌"}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4 mt-4">
                        <div
                          className={`p-4 rounded-lg ${
                            answer.correct ? "bg-green-100" : "bg-red-100"
                          }`}
                        >
                          <p className="text-sm font-semibold text-gray-700 mb-1">
                            Student&apos;s Answer
                          </p>
                          <p className="font-bold text-lg text-gray-900">
                            {answer.selectedAnswer}
                          </p>
                        </div>

                        <div className="p-4 rounded-lg bg-blue-100">
                          <p className="text-sm font-semibold text-gray-700 mb-1">
                            Correct Answer
                          </p>
                          <p className="font-bold text-lg text-blue-900">
                            {answer.correctAnswer}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <span className="text-6xl mb-4 block">📝</span>
                  <p className="text-xl font-semibold text-gray-700">
                    No answers recorded yet
                  </p>
                  <p className="text-gray-500 mt-2">
                    The student hasn&apos;t answered any questions
                  </p>
                </div>
              )}
            </div>

            {/* Statistics Summary */}
            {testResult.answers && testResult.answers.length > 0 && (
              <div className="bg-white shadow-xl rounded-2xl p-8 border-2 border-purple-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <span className="text-2xl">📊</span> Performance Statistics
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-6 bg-linear-to-br from-green-50 to-green-100 rounded-xl border-2 border-green-200">
                    <p className="text-sm font-semibold text-green-700 mb-2">
                      Correct Answers
                    </p>
                    <p className="text-4xl font-bold text-green-900">
                      {testResult.answers.filter((a) => a.correct).length}
                    </p>
                  </div>

                  <div className="text-center p-6 bg-linear-to-br from-red-50 to-red-100 rounded-xl border-2 border-red-200">
                    <p className="text-sm font-semibold text-red-700 mb-2">
                      Incorrect Answers
                    </p>
                    <p className="text-4xl font-bold text-red-900">
                      {testResult.answers.filter((a) => !a.correct).length}
                    </p>
                  </div>

                  <div className="text-center p-6 bg-linear-to-br from-blue-50 to-blue-100 rounded-xl border-2 border-blue-200">
                    <p className="text-sm font-semibold text-blue-700 mb-2">
                      Accuracy Rate
                    </p>
                    <p className="text-4xl font-bold text-blue-900">
                      {Math.round(
                        (testResult.answers.filter((a) => a.correct).length /
                          testResult.answers.length) *
                          100,
                      )}
                      %
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-center pb-8">
              <Link
                href="/admin/tests"
                className="px-8 py-4 bg-linear-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                ← Back to Tests
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
