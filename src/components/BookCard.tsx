import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Minus, BookOpen, Loader2 } from 'lucide-react'
import type { Book } from '@/features/books/books.api'

interface BookCardProps {
  book: Book
  isInMyBooks?: boolean
  onAdd?: (bookId: string) => Promise<void>
  onRemove?: (bookId: string) => Promise<void>
}

export function BookCard({ book, isInMyBooks = false, onAdd, onRemove }: BookCardProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)

  const handleAction = async () => {
    setIsLoading(true)
    try {
      if (isInMyBooks && onRemove) {
        await onRemove(book.id)
      } else if (!isInMyBooks && onAdd) {
        await onAdd(book.id)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-4">
        <div className="aspect-[3/4] overflow-hidden rounded-md bg-gray-100 relative">
          {book.cover && !imageError ? (
            <>
              {imageLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                  <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
                </div>
              )}
              <img
                src={book.cover}
                alt={book.name}
                className={`h-full w-full object-cover transition-all duration-300 ${
                  imageLoading ? 'opacity-0' : 'opacity-100 hover:scale-105'
                }`}
                onLoad={() => setImageLoading(false)}
                onError={() => {
                  setImageLoading(false)
                  setImageError(true)
                }}
              />
            </>
          ) : (
            <div className="h-full w-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <BookOpen className="h-12 w-12 text-gray-400 mb-2" />
              <span className="text-xs text-gray-500 text-center px-2">
                Capa não disponível
              </span>
            </div>
          )}
        </div>
        <CardTitle className="text-lg line-clamp-2">{book.name}</CardTitle>
        <CardDescription className="text-sm text-gray-600">
          {book.author && `por ${book.author}`}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0 flex flex-col flex-1">
        {book.description && (
          <p className="text-sm text-gray-700 mb-4 line-clamp-3">
            {book.description}
          </p>
        )}
        
        <div className="mt-auto pt-4">
          {isInMyBooks ? (
            onRemove && (
              <Button
                variant="destructive"
                size="sm"
                onClick={handleAction}
                disabled={isLoading}
                className="w-full"
              >
                <Minus className="h-4 w-4 mr-2" />
                {isLoading ? 'Removendo...' : 'Remover da minha lista'}
              </Button>
            )
          ) : (
            onAdd && (
              <Button
                size="sm"
                onClick={handleAction}
                disabled={isLoading}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-2" />
                {isLoading ? 'Adicionando...' : 'Adicionar à minha lista'}
              </Button>
            )
          )}
        </div>
      </CardContent>
    </Card>
  )
}
