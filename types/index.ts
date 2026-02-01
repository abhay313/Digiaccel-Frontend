// Shared TypeScript interfaces for the frontend

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
}

export interface Question {
  _id: string;
  questionText: string;
  options: string[];
  correctAnswer: string;
  difficulty: number;
  weight: number;
  subject?: string;
}

export interface CreateQuestionData {
  questionText: string;
  options: string[];
  correctAnswer: string;
  difficulty: number;
  weight: number;
  subject?: string;
}

export interface UpdateQuestionData {
  questionText?: string;
  options?: string[];
  correctAnswer?: string;
  difficulty?: number;
  weight?: number;
  subject?: string;
}

export interface Test {
  _id: string;
  testId: string;
  userId: string;
  score: number;
  totalQuestionsAttempted: number;
  currentDifficulty: number;
  isCompleted: boolean;
  consecutiveWrong: number;
  consecutiveCorrectAtMaxDifficulty: number;
  answers: TestAnswer[];
  createdAt: string;
  updatedAt: string;
}

export interface TestAnswer {
  questionId: string;
  questionText: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  difficultyAtTime: number;
}

export interface TestState {
  testId: string;
  currentDifficulty: number;
  score: number;
  totalQuestionsAttempted: number;
  status?: string;
  isCompleted?: boolean;
}

export interface QuestionResponse {
  id: string;
  questionText: string;
  options: string[];
  difficulty: number;
}

export interface StartTestResponse {
  test: TestState;
  question: QuestionResponse;
}

export interface SubmitAnswerResponse {
  correct: boolean;
  correctAnswer: string;
  nextQuestion?: QuestionResponse;
  question?: QuestionResponse;
  test?: TestState;
  testCompleted?: boolean;
  testEnded?: boolean;
  finalScore?: number;
  result?: {
    score: number;
    totalQuestionsAttempted: number;
    finalDifficulty: number;
  };
  testSummary?: {
    score: number;
    totalQuestionsAttempted: number;
    finalDifficulty: number;
  };
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
  role?: "user" | "admin";
}

export interface LoginData {
  email: string;
  password: string;
}
