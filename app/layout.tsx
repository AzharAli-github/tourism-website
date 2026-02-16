'use client'

import type { ReactNode } from 'react'
import { Geist, Geist_Mono } from 'next/font/google'
import { Provider } from 'react-redux'
import { store } from '@/lib/store'

import './globals.css'

const geist = Geist({ subsets: ['latin'] })
const geistMono = Geist_Mono({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Adventure Tours - Explore the World</title>
        <meta name="description" content="Discover amazing adventures and tours around the world. Book your next adventure with us." />
      </head>
      <body className={`${geist.className} antialiased bg-background text-foreground`}>
        <Provider store={store}>
          {children}
        </Provider>
      </body>
    </html>
  )
}
