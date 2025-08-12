export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  cover?: string;
}

const mockBooks: Book[] = [
  {
    id: '1',
    title: 'O Grande Gatsby',
    author: 'F. Scott Fitzgerald',
    description: 'Um romance clássico americano',
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop'
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    description: 'Um romance de ficção científica distópica',
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop'
  },
  {
    id: '3',
    title: 'O Sol é para Todos',
    author: 'Harper Lee',
    description: 'Um romance sobre injustiça racial e infância',
    cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop'
  }
];


export const booksApi = {
  listBooks: async (): Promise<Book[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return mockBooks;
  },

  listMyBooks: async (): Promise<Book[]> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return [mockBooks[0]];
  },

  addToMyBooks: async (bookId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Added book ${bookId} to my books`);
  },

  removeFromMyBooks: async (bookId: string): Promise<void> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log(`Removed book ${bookId} from my books`);
  }
};
