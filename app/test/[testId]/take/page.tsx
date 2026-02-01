// Interactive test-taking page with adaptive question delivery and answer submission
"use client";

import { useParams, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useTest } from "@/context/TestContext";
import { useState, useEffect } from "react";
import { apiService } from "@/lib/api";

export default function TakeTestPage() {
  const params = useParams();
  const router = useRouter();
  const { isAuthenticated, loading: authLoading } = useAuth();
  const {
    testState,
    currentQuestion,
    setTestState,
    setCurrentQuestion,
    resetTest,
  } = useTest();
  const testId = params.testId as string;

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [testEnded, setTestEnded] = useState(false);
  const [finalResult, setFinalResult] = useState<{
    score: number;
    totalQuestionsAttempted: number;
    finalDifficulty: number;
  } | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    // Don't do anything while auth is loading
    if (authLoading) return;

    if (!isAuthenticated) {
      router.push(`/test/${testId}`);
      return;
    }

    // Only start test once and when authenticated
    if (!testState && !hasStarted && isAuthenticated) {
      setHasStarted(true);
      startTest();
    }
  }, [isAuthenticated, authLoading, testState, hasStarted]);

  const startTest = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await apiService.startTest(testId);
      setTestState(response.test);
      setCurrentQuestion(response.question);
    } catch (err: unknown) {
      console.error("Error starting test:", err);
      const errorMessage = (err as Error).message || "Failed to start test";

      // More helpful error messages
      if (errorMessage.includes("No question found")) {
        setError(
          "No questions available in the database. Please run 'npm run seed' in the backend directory.",
        );
      } else if (errorMessage.includes("already exists")) {
        setError(
          "You've already started this test. Please use a different test ID or check your test history.",
        );
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer || !currentQuestion) return;

    setLoading(true);
    setError("");

    try {
      const response = await apiService.submitAnswer(
        testId,
        currentQuestion.id,
        selectedAnswer,
      );

      if (response.testEnded && response.result) {
        setTestEnded(true);
        setFinalResult(response.result);
        resetTest();
      } else if (response.test && response.question) {
        setTestState(response.test);
        setCurrentQuestion(response.question);
        setSelectedAnswer("");
      }
    } catch (err: unknown) {
      setError((err as Error).message || "Failed to submit answer");
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (testEnded && finalResult) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-green-50 to-blue-50">
        <div className="max-w-lg w-full mx-4">
          <div className="bg-white rounded-2xl shadow-2xl p-10">
            <div className="text-center">
              <div className="mb-6">
                <span className="text-7xl">🎉</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-3">
                Test Completed!
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Congratulations on finishing your adaptive test
              </p>

              <div className="space-y-4">
                <div className="bg-linear-to-br from-green-100 to-green-50 border-2 border-green-300 p-8 rounded-xl">
                  <p className="text-6xl font-bold text-green-700 mb-3">
                    {finalResult.score}
                  </p>
                  <p className="text-green-900 font-semibold text-lg">
                    Final Score
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 border-2 border-blue-200 p-5 rounded-xl">
                    <p className="text-3xl font-bold text-blue-700 mb-1">
                      {finalResult.totalQuestionsAttempted}
                    </p>
                    <p className="text-sm text-gray-700">Questions</p>
                  </div>
                  <div className="bg-purple-50 border-2 border-purple-200 p-5 rounded-xl">
                    <p className="text-3xl font-bold text-purple-700 mb-1">
                      {finalResult.finalDifficulty}
                    </p>
                    <p className="text-sm text-gray-700">Final Difficulty</p>
                  </div>
                </div>

                <button
                  onClick={() => router.push("/dashboard")}
                  className="w-full py-4 px-6 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all shadow-lg mt-6"
                >
                  ← Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading && !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-purple-50">
        <div className="text-center">
          <div className="mb-6">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
          </div>
          <p className="text-2xl font-semibold text-gray-800 mb-2">
            Starting Your Test...
          </p>
          <p className="text-gray-600">
            Please wait while we prepare your questions
          </p>
        </div>
      </div>
    );
  }

  if (error && !currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-red-50 to-orange-50 p-4">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-6">
            <span className="text-6xl">⚠️</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-4 mb-2">
              Oops! Something Went Wrong
            </h2>
          </div>

          <div className="bg-red-50 border-2 border-red-200 text-red-800 p-6 rounded-xl mb-6">
            <p className="font-semibold mb-2">Error Details:</p>
            <p className="text-sm">{error}</p>
          </div>

          {error.includes("No question") && (
            <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-xl mb-6">
              <p className="font-semibold text-blue-900 mb-3">💡 How to Fix:</p>
              <ol className="text-sm text-blue-800 space-y-2 list-decimal list-inside">
                <li>Open a terminal in the backend directory</li>
                <li>
                  Run:{" "}
                  <code className="bg-blue-100 px-2 py-1 rounded">
                    npm run seed
                  </code>
                </li>
                <li>Wait for ✓ Seeded 500 questions message</li>
                <li>Come back here and try again</li>
              </ol>
            </div>
          )}

          {error.includes("already exists") && (
            <div className="bg-yellow-50 border-2 border-yellow-200 p-6 rounded-xl mb-6">
              <p className="font-semibold text-yellow-900 mb-3">
                💡 Quick Fix:
              </p>
              <p className="text-sm text-yellow-800">
                Use a different test ID or start a new test from the dashboard.
              </p>
            </div>
          )}

          <div className="space-y-3">
            <button
              onClick={() => router.push("/test")}
              className="w-full py-3 px-4 bg-linear-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold hover:from-blue-700 hover:to-blue-800 transition"
            >
              Try with New Test ID
            </button>
            <button
              onClick={() => router.push("/dashboard")}
              className="w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-linear-to-r from-blue-600 to-purple-600 text-white p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-3xl font-bold">📚 Adaptive Test</h2>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg">
                <span className="text-sm font-semibold">
                  Question {(testState?.totalQuestionsAttempted ?? 0) + 1}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <div>
                  <p className="text-xs opacity-90">Difficulty</p>
                  <p className="font-bold text-lg">
                    {currentQuestion?.difficulty ||
                      testState?.currentDifficulty ||
                      5}
                    /10
                  </p>
                </div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <div>
                  <p className="text-xs opacity-90">Score</p>
                  <p className="font-bold text-lg">{testState?.score || 0}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="p-8">
            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 p-4 rounded-lg mb-6 flex items-center gap-3">
                <span className="text-2xl">⚠️</span>
                <span>{error}</span>
              </div>
            )}

            {currentQuestion && (
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {currentQuestion.questionText}
                  </h3>
                </div>

                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <label
                      key={index}
                      className={`group block p-5 border-2 rounded-xl cursor-pointer transition-all transform hover:scale-102 ${
                        selectedAnswer === option
                          ? "border-blue-500 bg-blue-50 shadow-lg"
                          : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                            selectedAnswer === option
                              ? "border-blue-500 bg-blue-500"
                              : "border-gray-300 group-hover:border-blue-400"
                          }`}
                        >
                          {selectedAnswer === option && (
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                          )}
                        </div>
                        <input
                          type="radio"
                          name="answer"
                          value={option}
                          checked={selectedAnswer === option}
                          onChange={(e) => setSelectedAnswer(e.target.value)}
                          className="sr-only"
                        />
                        <span className="text-lg font-medium text-gray-800 flex-1">
                          {option}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer || loading}
                    className="w-full py-4 px-6 bg-linear-to-r from-green-500 to-green-600 text-white rounded-xl font-bold text-lg hover:from-green-600 hover:to-green-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transform hover:scale-105 transition-all shadow-lg disabled:transform-none"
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
                        Submitting...
                      </span>
                    ) : (
                      "✓ Submit Answer"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Help Section */}
        <div className="mt-6 bg-white/80 backdrop-blur-sm rounded-xl p-6 border-2 border-blue-100">
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <span className="text-xl">💡</span>
            How It Works
          </h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Select your answer and click Submit</li>
            <li>• Correct answers increase difficulty</li>
            <li>• Wrong answers decrease difficulty</li>
            <li>• Test ends after 10 questions or 3 consecutive errors</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
