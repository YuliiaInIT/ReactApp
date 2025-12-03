import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Root() {
  return (
    <div className="min-h-screen bg-base-100">
      <header className="p-4 shadow-sm">
        <div className="container mx-auto">ReactApp</div>
      </header>
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  )
}
