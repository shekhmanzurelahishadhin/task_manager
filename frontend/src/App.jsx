import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <>
      <Dashboard />
      <Toaster
        position="bottom-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: '#1e2130',
            color: '#e2e8f0',
            border: '1px solid #2d3555',
            borderRadius: '10px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
        }}
      />
    </>
  )
}
