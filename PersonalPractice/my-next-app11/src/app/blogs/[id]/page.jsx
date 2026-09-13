'use client'
import { BlogContext } from '@/store'
import { useParams } from 'next/navigation'
import React, { useContext } from 'react'
import { useRouter } from 'next/navigation';

function SingleBlog() {
    const {id} = useParams()
    const ctx = useContext(BlogContext)
    const nav = useRouter()
    console.log(id)
    const data = ctx.blogs.find((ele) => ele.id == +id)

  return (
		<div>
			<h1>{data.title}</h1>
			<p>{data.description}</p>
			<button onClick={nav.back}>go back</button>
		</div>
	)
}

export default SingleBlog
