// Centralized API service for all HTTP requests to backend with type safety
import type {
  AuthResponse,
  RegisterData,
  LoginData,
  StartTestResponse,
  SubmitAnswerResponse,
  Question,
  CreateQuestionData,
  UpdateQuestionData,
  Test,
} from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

class ApiService {
  // Get JWT token from localStorage
  private getToken(): string | null {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const token = this.getToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response
        .json()
        .catch(() => ({ message: "Request failed" }));
      console.error("API Error:", {
        endpoint,
        status: response.status,
        error: error.message,
      });
      throw new Error(error.message || "Request failed");
    }

    return response.json();
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async login(data: LoginData): Promise<AuthResponse> {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async startTest(testId: string): Promise<StartTestResponse> {
    return this.request(`/tests/${testId}/start`, {
      method: "POST",
    });
  }

  async submitAnswer(
    testId: string,
    questionId: string,
    selectedAnswer: string,
  ): Promise<SubmitAnswerResponse> {
    return this.request(`/tests/${testId}/questions/${questionId}/answer`, {
      method: "POST",
      body: JSON.stringify({ selectedAnswer }),
    });
  }

  async getTestById(testId: string): Promise<Test> {
    return this.request(`/tests/${testId}`);
  }

  async getQuestions(): Promise<Question[]> {
    return this.request("/questions");
  }

  async createQuestion(data: CreateQuestionData): Promise<Question> {
    return this.request("/questions", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateQuestion(
    id: string,
    data: UpdateQuestionData,
  ): Promise<Question> {
    return this.request(`/questions/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    });
  }

  async deleteQuestion(id: string): Promise<void> {
    return this.request(`/questions/${id}`, {
      method: "DELETE",
    });
  }
}

export const apiService = new ApiService();
