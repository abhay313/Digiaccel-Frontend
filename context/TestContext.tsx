// Test context managing adaptive test state and current question
"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface Question {
  id: string;
  questionText: string;
  options: string[];
  difficulty: number;
}

interface TestState {
  testId: string;
  currentDifficulty: number;
  totalQuestionsAttempted: number;
  score: number;
  status?: string;
}

interface TestContextType {
  testState: TestState | null;
  currentQuestion: Question | null;
  setTestState: (state: TestState) => void;
  setCurrentQuestion: (question: Question) => void;
  resetTest: () => void;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: ReactNode }) {
  const [testState, setTestState] = useState<TestState | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);

  const resetTest = () => {
    setTestState(null);
    setCurrentQuestion(null);
  };

  return (
    <TestContext.Provider
      value={{
        testState,
        currentQuestion,
        setTestState,
        setCurrentQuestion,
        resetTest,
      }}
    >
      {children}
    </TestContext.Provider>
  );
}

export function useTest() {
  const context = useContext(TestContext);
  if (context === undefined) {
    throw new Error("useTest must be used within a TestProvider");
  }
  return context;
}
