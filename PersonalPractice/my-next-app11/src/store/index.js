"use client"
import { createContext, useEffect, useState } from "react";

export const BlogContext = createContext({
    blogs : [],
    setBlog:()=>{}
})

export const BlogContextProvider = ({children})=>{
    const [blog, setBlog] = useState([])
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(res=>res.json())
        .then(setBlog)
        .catch(console.error)
    },[])
    return (
        <BlogContext.Provider value={{ blogs:blog, setBlog:setBlog }}>
        {children}
        </BlogContext.Provider>
    )
}