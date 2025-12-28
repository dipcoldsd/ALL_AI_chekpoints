import { useState } from 'react'
import '../App.css'

function TodoInput({ onAdd }) {
    const [text, setText] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (text.trim()) {
            onAdd(text.trim())
            setText('')
        }
    }

    return (
        <form className="input-group" onSubmit={handleSubmit}>
            <input
                type="text"
                className="todo-input"
                placeholder="What needs to be done?"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit" className="add-btn">
                Add
            </button>
        </form>
    )
}

export default TodoInput
