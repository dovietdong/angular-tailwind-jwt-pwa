export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  username: string;
  role: string;
}

export interface DecodedToken {
  exp: number;
  iat: number;
  sub?: string;
}
