'use client'
import React, { useReducer, useRef } from 'react'
const initial = []
const reducerFn = (state, action)=>{
    switch (action.type) {
        case "add":
            return [...state, action.payload.todo]
        case "remove":
            return state.filter((ele, idx)=>idx != action.payload.idx)
        default:
            break;
    }

}
function ReduceTodo() {
    const [todoList, dispatch] = useReducer(reducerFn, initial)
    const todoRef = useRef()
    console.log('todoList', todoList)
    const submitTodo = e =>{
        e.preventDefault()
        dispatch({ type: 'add', payload:{todo: todoRef.current.value}})
        todoRef.current.value = ""

    }
    const removeTodo = (idx)=>{
        dispatch({type:'remove', payload:{idx:idx}})
    }
  return (
		<div>
			<main>
				<form onSubmit={submitTodo}>
					<label htmlFor='todo'>
						<input type='text' name='todo' id='todo' ref={todoRef} />
					</label>
					<button type='submit'>submit</button>
				</form>
			</main>
			<div>
				{todoList.length > 0 &&
					todoList.map((ele, idx) => {
						return (
							<li key={idx} onClick={removeTodo.bind(this, idx)}>
								{ele}
							</li>
						)
					})}
			</div>
		</div>
	)
}

export default ReduceTodo
