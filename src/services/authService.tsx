import axios from 'axios';

const API_URL = 'https://jwt-auth-eight-neon.vercel.app';

export interface LoginResponse {
  accessToken?: string;
  refreshToken?: string;
  token?: string;
  msg?: string;
}

export interface ApiError {
  status?: number;
  msg?: string;
}

export const loginService = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(`${API_URL}/login`, {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<LoginResponse>(error)) {
      throw (
        error.response?.data ?? {
          msg: 'Login gagal',
        }
      );
    }
    throw { msg: 'Login gagal' } satisfies ApiError;
  }
};
