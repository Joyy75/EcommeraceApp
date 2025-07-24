import React from 'react'

const Footer = () => {
    const date = new Date();
  return (
    <footer className="text-white mt-auto py-2 text-center mx-5 bg-black">
      {date.getFullYear()} &copy; All rights reserved
    </footer>
  )
}

export default Footer


