import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router';
import App from './App.tsx';
import SelectQuizesBoard from './components/SelectQuizesBoard.tsx';
import CreateQuizBoard from './components/CreateQuizBoard.tsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/select-quizes",
    element: <SelectQuizesBoard />,
  },
  {
    path: "/create-quiz",
    element: <CreateQuizBoard />
  }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
