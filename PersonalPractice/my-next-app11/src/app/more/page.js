"use client"
import { BlogContext } from '@/store'
import React, { useContext } from 'react'

function More() {
  const ctx = useContext(BlogContext)
  console.log(ctx)
  return (
    <h1>More</h1>
  )
}

export default More