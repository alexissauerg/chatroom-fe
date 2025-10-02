import axios from 'axios';
import type { AxiosInstance } from 'axios';
import type { AuthResponse, LoginRequest, RegisterRequest, Message } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.api.interceptors.request.use((config) => {
      const token = localStorage.getItem('token');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response) {
          const status = error.response.status;
          const message = error.response.data?.message || error.response.data?.error;

          switch (status) {
            case 401:
              throw new Error(message || 'Usuario o contraseña incorrectos');
            case 403:
              throw new Error('No tienes permisos para realizar esta acción');
            case 404:
              throw new Error('Recurso no encontrado');
            case 500:
              throw new Error('Error del servidor. Intenta de nuevo más tarde');
            default:
              throw new Error(message || 'Ocurrió un error. Intenta de nuevo');
          }
        } else if (error.request) {
          throw new Error('No se pudo conectar con el servidor. Verifica tu conexión');
        } else {
          throw new Error(error.message || 'Ocurrió un error inesperado');
        }
      }
    );
  }

  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await this.api.post<AuthResponse>('/auth/login', data);
    return response.data;
  }

  async register(data: RegisterRequest): Promise<{ message: string }> {
    const response = await this.api.post<{ message: string }>('/auth/register', data);
    return response.data;
  }

  async getMessages(limit: number = 50): Promise<Message[]> {
    const response = await this.api.get<Message[]>('/chat/messages', {
      params: { limit },
    });
    return response.data;
  }

  async sendMessage(content: string): Promise<Message> {
    const response = await this.api.post<Message>('/chat/messages', { content });
    return response.data;
  }
}

export const apiService = new ApiService();
