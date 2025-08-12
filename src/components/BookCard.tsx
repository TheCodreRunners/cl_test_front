import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Minus } from 'lucide-react'
import type { Book } from '@/features/books/books.api'

interface BookCardProps {
  book: Book
  isInMyBooks?: boolean
  onAdd?: (bookId: string) => Promise<void>
  onRemove?: (bookId: string) => Promise<void>
}

export function BookCard({ book, isInMyBooks = false, onAdd, onRemove }: BookCardProps) {
  const [isLoading, setIsLoading] = useState(false)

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
    <Card className="h-full">
      <CardHeader className="pb-4">
        {book.cover && (
          <div className="aspect-[3/4] overflow-hidden rounded-md bg-gray-100">
            <img
              src={book.cover}
              alt={book.title}
              className="h-full w-full object-cover transition-transform hover:scale-105"
            />
          </div>
        )}
        <CardTitle className="text-lg line-clamp-2">{book.title}</CardTitle>
        <CardDescription className="text-sm text-gray-600">
          por {book.author}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0 flex flex-col justify-between flex-1">
        {book.description && (
          <p className="text-sm text-gray-700 mb-4 line-clamp-3">
            {book.description}
          </p>
        )}
        
        <div className="mt-auto">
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
