import { getFullUrl } from '../config/api';

export interface RegisterRequest {
  name: string;
  phone: string;
  password: string;
  address: string;
}

export interface LoginRequest {
  phone: string;
  password: string;
}

export interface AuthResponse {
  userId: string;
  name: string;
  phone: string;
  address: string;
  role: 'user' | 'admin';
  token: string;
  message: string;
}

export interface ErrorResponse {
  error: string;
  message: string;
}

// Register new user
export const registerUser = async (data: RegisterRequest): Promise<AuthResponse> => {
  try {
    const response = await fetch(getFullUrl('/auth/register'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Registration failed');
    }

    return result;
  } catch (error: any) {
    console.error('Register error:', error);
    throw error;
  }
};

// Login user
export const loginUser = async (data: LoginRequest): Promise<AuthResponse> => {
  try {
    const response = await fetch(getFullUrl('/auth/login'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Login failed');
    }

    return result;
  } catch (error: any) {
    console.error('Login error:', error);
    throw error;
  }
};

// Validate existing token
export const validateToken = async (token: string): Promise<AuthResponse> => {
  try {
    const response = await fetch(getFullUrl('/auth/validate'), {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Token validation failed');
    }

    return result;
  } catch (error: any) {
    console.error('Validate token error:', error);
    throw error;
  }
};
