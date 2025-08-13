# Books App - Frontend

Aplicação web para gerenciamento de livros desenvolvida com React, TypeScript e Vite. Interface moderna e responsiva para interagir com a API de livros.

## Tecnologias Utilizadas

### Core
- **React 18** - Biblioteca para construção de interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Vite** - Build tool e dev server ultrarrápido

### Styling & UI
- **TailwindCSS** - Framework CSS utility-first
- **Lucide React** - Biblioteca de ícones moderna
- **CSS Modules** - Estilos componentizados

### State Management & Data
- **Zustand** - Gerenciamento de estado leve e simples
- **Axios** - Cliente HTTP para requisições à API

### Routing & Navigation
- **React Router DOM** - Roteamento client-side

### Desenvolvimento
- **ESLint** - Linter para qualidade de código
- **PostCSS** - Processamento de CSS
- **Docker** - Containerização para desenvolvimento

## Funcionalidades

### Autenticação
- Login e registro de usuários
- Proteção de rotas privadas
- Gerenciamento de tokens JWT

### Livros
- Listagem de livros com paginação infinita
- Busca e filtros
- Adicionar/remover livros da biblioteca pessoal
- Interface responsiva para mobile e desktop

### UX/UI
- Design responsivo (mobile-first)
- Loading states e placeholders
- Header fixo com navegação
- Estados vazios elegantes

## Estrutura do Projeto

```
src/
├── app/
│   ├── ProtectedRoute.tsx    # Proteção de rotas
│   └── routes.tsx           # Configuração de rotas
├── components/
│   ├── ui/                  # Componentes base (button, card, input...)
│   ├── BookCard.tsx         # Card individual de livro
│   ├── EmptyState.tsx       # Estado vazio
│   └── Header.tsx           # Cabeçalho da aplicação
├── features/
│   ├── auth/                # Módulo de autenticação
│   │   ├── auth.api.ts      # Chamadas da API
│   │   ├── auth.store.ts    # Store Zustand
│   │   ├── LoginPage.tsx    # Página de login
│   │   └── RegisterPage.tsx # Página de registro
│   └── books/               # Módulo de livros
│       ├── books.api.ts     # Chamadas da API
│       ├── BooksPage.tsx    # Listagem de livros
│       └── MyBooksPage.tsx  # Biblioteca pessoal
├── lib/
│   ├── api.ts              # Configuração do Axios
│   ├── storage.ts          # Utilitários de localStorage
│   └── utils.ts            # Funções utilitárias
└── assets/                 # Imagens e recursos estáticos
```

## Pré-requisitos

- Node.js 20+ 
- npm ou yarn
- Docker (opcional)

## Instalação e Execução

### Desenvolvimento Local

1. **Clone o repositório**
```bash
git clone <repository-url>
cd cl_test_front
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
```bash
# Crie um arquivo .env.local
VITE_API_URL=http://localhost:3000
```

4. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Docker (Recomendado)

1. **Suba o container**
```bash
docker-compose up -d --build
```

2. **Acesse a aplicação**
```
http://localhost:5173
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Linting
npm run lint
```

## Configuração da API

A aplicação se comunica com uma API REST. Configure a URL base no arquivo `.env`:

```env
VITE_API_URL=http://localhost:3000
```

### Endpoints utilizados:

- `POST /auth/login` - Login
- `POST /auth/register` - Registro
- `GET /books` - Lista livros com paginação
- `GET /me/books` - Livros do usuário
- `POST /me/books/:id` - Adicionar livro
- `DELETE /me/books/:id` - Remover livro

## Recursos Implementados

### Infinity Scroll
- Carregamento automático de mais livros ao scrollar
- Loading states durante carregamento
- Performance otimizada com Intersection Observer

### Responsividade
- Design mobile-first
- Header adaptativo com ícones no mobile
- Grid responsivo para cards de livros

### Estados de Loading
- Skeletons para carregamento de livros
- Placeholders para imagens que falharam
- Loading spinners em ações

### Gerenciamento de Estado
```typescript
// Exemplo do store de autenticação
const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  login: async (credentials) => {
    // Login logic
  },
  logout: () => {
    // Logout logic
  }
}))
```


a