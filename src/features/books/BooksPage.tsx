import { useEffect, useState, useRef, useCallback } from 'react'
import { BookCard } from '@/components/BookCard'
import { EmptyState } from '@/components/EmptyState'
import { booksApi, type Book } from './books.api'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export function BooksPage() {
  const [books, setBooks] = useState<Book[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const observer = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    loadBooks()
  }, [])

  const loadBooks = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const response = await booksApi.listBooks(1, 12)
      setBooks(response.data)
      setCurrentPage(1)
      setHasMore(response.page < response.totalPages)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Falha ao carregar livros'
      setError(message)
      toast.error('Falha ao carregar livros')
    } finally {
      setIsLoading(false)
    }
  }

  const loadMoreBooks = useCallback(async () => {
    if (isLoadingMore || !hasMore) return
    
    try {
      setIsLoadingMore(true)
      const nextPage = currentPage + 1
      const response = await booksApi.listBooks(nextPage, 10)
      setBooks(prev => [...prev, ...response.data])
      setCurrentPage(nextPage)
      setHasMore(nextPage < response.totalPages)
    } catch {
      toast.error('Falha ao carregar mais livros')
    } finally {
      setIsLoadingMore(false)
    }
  }, [currentPage, hasMore, isLoadingMore])

  const lastBookElementRef = useCallback((node: HTMLDivElement | null) => {
    if (isLoadingMore) return
    if (observer.current) observer.current.disconnect()
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        loadMoreBooks()
      }
    })
    if (node) observer.current.observe(node)
  }, [isLoadingMore, hasMore, loadMoreBooks])

  const handleAddToMyBooks = async (bookId: string) => {
    try {
      await booksApi.addToMyBooks(bookId)
      toast.success('Livro adicionado à sua lista!')
    } catch {
      toast.error('Falha ao adicionar livro')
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
        {books.map((book, index) => {
          if (books.length === index + 1) {
            return (
              <div key={book.id} ref={lastBookElementRef}>
                <BookCard
                  book={book}
                  onAdd={handleAddToMyBooks}
                />
              </div>
            )
          } else {
            return (
              <BookCard
                key={book.id}
                book={book}
                onAdd={handleAddToMyBooks}
              />
            )
          }
        })}
      </div>

      {isLoadingMore && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
          <span className="ml-2 text-gray-600">Carregando mais livros...</span>
        </div>
      )}

      {!hasMore && books.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">Você viu todos os livros disponíveis!</p>
        </div>
      )}
    </div>
  )
}
