import { createBrowserRouter, Navigate, RouterProvider } from 'react-router'
import ArticleView from './components/ArticleView.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import IngestPanel from './components/IngestPanel.jsx'
import ListOfArticles from './components/ListOfArticles.jsx'
import LoginForm from './components/LoginForm.jsx'
import RegisterForm from './components/RegisterForm.jsx'
import ResearchPanel from './components/ResearchPanel.jsx'
import RootLayout from './components/RootLayout.jsx'
import SearchPanel from './components/SearchPanel.jsx'

const router = createBrowserRouter([
  { path: '/login', element: <LoginForm /> },
  { path: '/register', element: <RegisterForm /> },
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'articles', element: <ListOfArticles /> },
      { path: 'articles/:articleId', element: <ArticleView /> },
      { path: 'ingest', element: <IngestPanel /> },
      { path: 'search', element: <SearchPanel /> },
      { path: 'chat', element: <ChatWindow /> },
      { path: 'research', element: <ResearchPanel /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
