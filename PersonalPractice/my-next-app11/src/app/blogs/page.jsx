'use client'
import { BlogContext } from '@/store'
import Link from 'next/link'
import React, { useContext } from 'react'

function Blogs() {
    const {blogs} = useContext(BlogContext)
  return (
    <div>
      <h1>Create Blogs</h1>
      <ul>
        {blogs.map(blog=>{
            return (
							<li key={blog.id}>
								<Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
							</li>
						)
        })}
      </ul>
    </div>
  )
}

export default Blogs
