import React from 'react'

const Footer = () => {
    const date = new Date();
  return (
    <footer className="text-black mt-auto py-2 text-center mx-5 bg-blue-200 rounded-2xl ">
      {date.getFullYear()} &copy; All rights reserved by Joyy
    </footer>
  )
}

export default Footer


