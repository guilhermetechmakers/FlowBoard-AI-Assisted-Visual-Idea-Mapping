import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'

import { DashboardLayout } from '@/components/layout/DashboardLayout'

import Landing from '@/pages/Landing'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import PasswordReset from '@/pages/PasswordReset'
import EmailVerification from '@/pages/EmailVerification'
import Dashboard from '@/pages/Dashboard'
import Board from '@/pages/Board'
import Templates from '@/pages/Templates'
import ImportExport from '@/pages/ImportExport'
import Settings from '@/pages/Settings'
import About from '@/pages/About'
import AdminDashboard from '@/pages/AdminDashboard'
import Profile from '@/pages/Profile'
import Checkout from '@/pages/Checkout'
import BillingHistory from '@/pages/BillingHistory'
import Privacy from '@/pages/Privacy'
import Terms from '@/pages/Terms'
import NotFound from '@/pages/NotFound'
import ServerError from '@/pages/ServerError'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<PasswordReset />} />
          <Route path="/verify-email" element={<EmailVerification />} />
          <Route path="/about" element={<About />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/500" element={<ServerError />} />

          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="projects" element={<Dashboard />} />
            <Route path="templates" element={<Templates />} />
            <Route path="import" element={<ImportExport />} />
            <Route path="settings" element={<Settings />} />
            <Route path="profile" element={<Profile />} />
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="billing" element={<BillingHistory />} />
          </Route>

          <Route path="/board" element={<Board />} />
          <Route path="/board/:id" element={<Board />} />
          <Route path="/templates" element={<Templates />} />

          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
    </QueryClientProvider>
  )
}

export default App
