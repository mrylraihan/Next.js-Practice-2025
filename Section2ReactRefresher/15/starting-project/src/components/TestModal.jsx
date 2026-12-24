import React from 'react'
import "./TestModal.css"
function TestModal({ setIsOpen }) {
  return (
    <div className="overlay">
      <div className="modal">
        <button onClick={() => setIsOpen(false)}>Close</button>
      </div>
    </div>
  )
}

export default TestModal
