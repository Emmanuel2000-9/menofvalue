import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CartProvider } from '@/components/cart/cart-context'
export const metadata: Metadata = { title: 'Men of Value — Objects of character', description: 'Considered goods for the modern man.' }
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#f5f2ec' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body className="antialiased"><CartProvider><Header/><main>{children}</main><Footer/></CartProvider>{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
