'use client'
import React, { useActionState } from 'react'

const initial = {
  firstName:"",
  lastName:"",
}
const actionFn = (prevState, formData) =>{
  const data = Object.fromEntries(formData)
  return data
}
function FormPractice2() {
  const [data, actionHandler] = useActionState(actionFn, initial)
  console.log(data)
  return (
    <div>
      <h1>Form Practice useActiveState</h1>
      <form action={actionHandler}>
        <div>
          <label>
            <input type="text" name="firstName"/>
          </label>
        </div>
        <div>
          <label>
            <input type="text" name="lastName"/>
          </label>
        </div>
        <button type='submit'>submit</button>
      </form>
    </div>
  )
}

export default FormPractice2
