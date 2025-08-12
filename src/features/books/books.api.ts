import { api } from '@/lib/api';

export interface Book {
  id: string;
  name: string;
  author?: string;
  description?: string;
  cover?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResponse {
  data: Book[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const booksApi = {
  listBooks: async (page: number = 1, limit: number = 12): Promise<PaginatedResponse> => {
    const response = await api.get(`/books?page=${page}&limit=${limit}`);
    return response.data;
  },

  listMyBooks: async (): Promise<Book[]> => {
    const response = await api.get('/me/books');
    return response.data;
  },

  addToMyBooks: async (bookId: string): Promise<void> => {
    await api.post(`/me/books/${bookId}`);
  },

  removeFromMyBooks: async (bookId: string): Promise<void> => {
    await api.delete(`/me/books/${bookId}`);
  }
};
