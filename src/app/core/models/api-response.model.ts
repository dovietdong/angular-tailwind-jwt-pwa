export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors: any;
}

export interface AuthResponse {
  token: string;
  email: string;
  username: string;
  role: string;
}

export interface ApiError {
  error: string;
}
