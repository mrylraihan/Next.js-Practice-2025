'use client'
import React, { useReducer } from 'react'

const initial = {
  firstName:"",
  lastName:"",
}

const reducerFn = (prev, action)=>{
    if(action.type == 'firstName'){
        return { ...prev, firstName :action.value}
    }else if(action.type == 'lastName'){
        return { ...prev, lastName :action.value}
    }else{
        return initial
    }
}
function ReducerPractice() {
    const [data, dispatch] = useReducer(reducerFn, initial)
    console.log(data)
    const firstNameHandler = (e)=>{
        dispatch({ type: 'firstName', value : e.target.value})
    }
    const lastNameHandler = (e)=>{
        dispatch({ type: 'lastName', value : e.target.value})
    }
    const submitHandler = (e)=>{
        e.preventDefault()
        dispatch({type:"reset"})
    }
  return (
		<div>
			<h1>useReducer Practice</h1>
			<form onSubmit={submitHandler}>
				<div>
					<label>
						<input
							type='text'
							value={data.firstName}
							onChange={firstNameHandler}
						/>
					</label>
				</div>
				<div>
					<label>
						<input
							type='text'
							value={data.lastName}
							onChange={lastNameHandler}
						/>
					</label>
				</div>
				<button type='submit'>submit</button>
			</form>
		</div>
	)
}

export default ReducerPractice
