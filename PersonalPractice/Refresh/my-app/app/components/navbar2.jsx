'use client'
import { useRouter } from 'next/navigation'
import React from 'react'

function Navbar2() {
  const router = useRouter()
  return (
    <header>
      <p onClick={router.push.bind(null, '/')}>Home client</p>
     <p onClick={router.push.bind(null, '/about')}>about client</p>
    </header>
  )
}

export default Navbar2
