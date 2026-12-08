import React from 'react'
import { Header } from './Header'
import { Outlet } from 'react-router'

export const Layout = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
