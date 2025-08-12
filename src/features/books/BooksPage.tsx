import { useEffect, useState } from 'react'
import { BookCard } from '@/components/BookCard'
import { EmptyState } from '@/components/EmptyState'
import { booksApi, type Book } from './books.api'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadBooks()
  }, [])

  const loadBooks = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await booksApi.listBooks()
      setBooks(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha ao carregar livros'
      setError(message)
      toast.error('Falha ao carregar livros')
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToMyBooks = async (bookId: string) => {
    try {
      await booksApi.addToMyBooks(bookId)
      toast.success('Livro adicionado à sua lista!')
    } catch (err) {
      toast.error('Falha ao adicionar livro')
      throw err
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
        <span className="ml-2 text-gray-600">Carregando livros...</span>
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="Erro ao carregar livros"
        description={error}
        icon={<div className="h-12 w-12 text-red-400">⚠️</div>}
      />
    )
  }

  if (books.length === 0) {
    return (
      <EmptyState
        title="Nenhum livro disponível"
        description="Não há livros no catálogo no momento."
      />
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Todos os Livros</h1>
        <p className="text-gray-600">Descubra sua próxima leitura favorita</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAdd={handleAddToMyBooks}
          />
        ))}
      </div>
    </div>
  )
}
