import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/features/auth/auth.store'
import { BookOpen, LogOut, Library, Book } from 'lucide-react'

export function Header() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="text-lg sm:text-xl font-bold text-gray-900 hidden sm:block">
                Minhas Leituras
              </span>
              <span className="text-lg font-bold text-gray-900 sm:hidden">
                ML
              </span>
            </Link>
          </div>

          {user && (
            <nav className="flex items-center space-x-1 sm:space-x-4">
              <Link
                to="/"
                className="hidden sm:block text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Livros
              </Link>
              <Link to="/" className="sm:hidden">
                <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                  <Library className="h-4 w-4" />
                </Button>
              </Link>
              
              <Link
                to="/my-books"
                className="hidden sm:block text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Meus Livros
              </Link>
              <Link to="/my-books" className="sm:hidden">
                <Button variant="ghost" size="sm" className="h-9 w-9 p-0">
                  <Book className="h-4 w-4" />
                </Button>
              </Link>

              <div className="flex items-center space-x-2 sm:space-x-3">
                <span className="text-xs sm:text-sm text-gray-700 hidden md:block">
                  Bem-vindo, {user.name}
                </span>
                <span className="text-xs text-gray-700 md:hidden">
                  {user.name.split(' ')[0]}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center space-x-1 px-2 sm:px-3"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="hidden sm:block">Sair</span>
                </Button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
