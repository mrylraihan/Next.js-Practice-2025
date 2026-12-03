import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <header>
      <Link href={'/'}><p>Home</p></Link>
      <Link href={'/about'}><p>about</p></Link>
    </header>
  )
}

export default Navbar
