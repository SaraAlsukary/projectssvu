import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AnnouncementBar from './components/ui/AnnouncementBar';
import { ChatProvider } from './context/ChatContext.tsx'
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1, // عدد محاولات إعادة الطلب عند الفشل
      refetchOnWindowFocus: false, // عدم تحديث البيانات تلقائياً عند العودة للمتصفح
    },
  },
});
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <AnnouncementBar />
        <ChatProvider>
          <App />
        </ChatProvider>
        <Toaster position="top-center" reverseOrder={false} />
      </QueryClientProvider>
    </AuthProvider>
  </StrictMode>,
)
