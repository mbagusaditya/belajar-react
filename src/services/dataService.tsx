import axios from 'axios';
import type { ApiError } from './authService';

const API_URL = 'https://jwt-auth-eight-neon.vercel.app';

export interface Goal {
  id?: number | string;
  present_amount?: number;
  target_amount?: number;
}

interface GoalsResponse {
  data?: Goal[];
}

export const goalService = async (): Promise<Goal | undefined> => {
  try {
    const token = localStorage.getItem('token');

    const response = await axios.get<GoalsResponse>(`${API_URL}/goals`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data?.[0];
  } catch (error) {
    if (axios.isAxiosError<{ msg?: string }>(error)) {
      throw {
        status: error.response?.status,
        msg: error.response?.data?.msg,
      } satisfies ApiError;
    }
    throw { msg: 'Gagal mengambil data goals' } satisfies ApiError;
  }
};

export const logoutService = async (): Promise<void> => {
  try {
    const token = localStorage.getItem('token');

    await axios.post(
      `${API_URL}/logout`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  } catch (error) {
    if (axios.isAxiosError<{ msg?: string }>(error)) {
      throw {
        status: error.response?.status,
        msg: error.response?.data?.msg,
      } satisfies ApiError;
    }
    throw { msg: 'Gagal logout' } satisfies ApiError;
  }
};
