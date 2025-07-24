import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import { Toaster } from 'react-hot-toast'

const MainLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <Toaster 
        toastOptions={{
          // Define default options
          className: '',
          duration: 1000,
          // removeDelay: 1000,
          // style: {
          //   background: '#363636',
          //   color: '#fff',
          // },

          // // Default options for specific types
          // success: {
          //   duration: 3000,
          //   iconTheme: {
          //     primary: 'green',
          //     secondary: 'black',
          //   },
          // },
        }}
      />
    </>
  )
}

export default MainLayout
