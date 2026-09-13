'use client'
import { BlogContext } from '@/store'
import React, { useActionState, useContext, useEffect } from 'react'

export const actionHandlerBlog = (prev, formData)=>{
    const data = Object.fromEntries(formData)
    return data
}

function CreateBlogs() {
    const ctx = useContext(BlogContext)
    const [data, actionHandler] = useActionState(actionHandlerBlog, {})

    useEffect(() => {
    ctx.setBlog(prev=>{
    return [...prev, { ...data, id: prev.length + 1 }]
    })
    }, [data])

  return (
		<div>
			<h1>Create Blogs</h1>
			<form action={actionHandler}>
				<div>
					<label htmlFor='title'>
						title: 
						<input type='text' name='title' id='title' />
					</label>
				</div>
				<div>
					<label htmlFor='description'>
						description:
						<input type='text' name='description' id='description' />
					</label>
				</div>
                <button type='submit'>submit</button>
			</form>
		</div>
	)
}

export default CreateBlogs
