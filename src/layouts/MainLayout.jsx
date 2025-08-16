import React from 'react'
import { Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <div>
      <nav>
        nav for main
      </nav>
      <Outlet />
    </div>
  )
}

export default MainLayout
