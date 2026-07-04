'use client'
import React, { useActionState } from 'react'
const actionHandlerFN = (prev,formData )=>{
    const data = Object.fromEntries(formData)
	console.log("data in action-handler", data)
    return data
}
function FormData3 () {
    const [data, actionHandler, loading] = useActionState(actionHandlerFN, {name:"", age:0})
    console.log(data)
    console.log("is loading", loading)
    
  return (
		<div>
			<form action={actionHandler}>
				<div>
					<label htmlFor='name'>
						<input type='text' name='name' id='name' />
					</label>
				</div>
				<div>
					<label htmlFor='age'>
						<input type='number' name='age' id='age' />
					</label>
				</div>
                <button>submit</button>
			</form>
		</div>
	)
}

export default FormData3
