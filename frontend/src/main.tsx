import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ThemeProvider } from '@/components/theme-provider.tsx'
import { RouterProvider } from 'react-router'
import router from '@/router'
import { Provider as ReduxProvider } from 'react-redux'
import { store } from '@/redux/store'
import { Toaster } from 'sonner'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <ReduxProvider store={store} >
         <Toaster />
        <RouterProvider router={router} />
      </ReduxProvider>     
    </ThemeProvider>
  </StrictMode>,
)
