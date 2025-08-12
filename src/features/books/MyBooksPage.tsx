import { useEffect, useState } from 'react'
import { BookCard } from '@/components/BookCard'
import { EmptyState } from '@/components/EmptyState'
import { booksApi, type Book } from './books.api'
import { toast } from 'sonner'
import { Loader2, Heart } from 'lucide-react'

export function MyBooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!books?.length) {
      loadMyBooks()
    }
  }, [])

  const loadMyBooks = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await booksApi.listMyBooks()
      console.log(data)
      setBooks(data)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha ao carregar seus livros'
      setError(message)
      toast.error('Falha ao carregar seus livros')
    } finally {
      setIsLoading(false)
    }
  }

  const handleRemoveFromMyBooks = async (bookId: string) => {
    try {
      await booksApi.removeFromMyBooks(bookId)
      setBooks(books?.filter(book => book.id !== bookId))
      toast.success('Livro removido da sua lista!')
    } catch (err) {
      toast.error('Falha ao remover livro')
      throw err
    }
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
        <span className="ml-2 text-gray-600">Carregando seus livros...</span>
      </div>
    )
  }

  if (error) {
    return (
      <EmptyState
        title="Erro ao carregar seus livros"
        description={error}
        icon={<div className="h-12 w-12 text-red-400">⚠️</div>}
      />
    )
  }

  if (!books?.length) {
    console.log('Nenhum livro encontrado na lista',books)
    return (
      <EmptyState
        title="Nenhum livro na sua lista"
        description="Você ainda não adicionou nenhum livro à sua lista de leitura. Comece explorando e adicione alguns livros!"
        icon={<Heart className="h-12 w-12 text-gray-400" />}
      />
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Meus Livros</h1>
        <p className="text-gray-600">Sua coleção pessoal de leitura</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {books?.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            isInMyBooks={true}
            onRemove={handleRemoveFromMyBooks}
          />
        ))}
      </div>
    </div>
  )
}
