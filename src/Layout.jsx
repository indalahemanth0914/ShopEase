import React from 'react'
import Navigation from './components/Navigation/Navigation'
import { Outlet } from 'react-router-dom'
import Footer from './components/Sections/Footer/Footer'

const Layout = () => {
  return (
    <>
    <Navigation />
    <Outlet />
    <Footer />
    </>
  )
}

export default Layout