import { useState, useRef, useEffect } from 'react'
import '../App.css'

function TodoItem({ todo, onDelete, onToggle, onEdit }) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState(todo.text)
    const [editComplete, setEditComplete] = useState(false) // Track if edit was confirmed
    const inputRef = useRef(null)

    useEffect(() => {
        if (isEditing) {
            inputRef.current.focus()
        }
    }, [isEditing])

    const handleEdit = () => {
        setIsEditing(true)
        setEditComplete(false)
    }

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(todo.id, editText.trim())
            setIsEditing(false)
            setEditComplete(true)
        }
    }

    // Handle Enter key to save
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleSave()
        } else if (e.key === 'Escape') {
            setEditText(todo.text)
            setIsEditing(false)
        }
    }

    // Handle blur - save if not cancelled (optional UX choice: save on blur)
    const handleBlur = () => {
        // Only save if we haven't already completed the edit (to avoid double calls with Enter)
        if (!editComplete) {
            handleSave()
        }
    }

    return (
        <div className="todo-item">
            <input
                type="checkbox"
                className="todo-checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />

            {isEditing ? (
                <input
                    ref={inputRef}
                    type="text"
                    className="todo-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleBlur}
                    onKeyDown={handleKeyDown}
                />
            ) : (
                <span
                    className={`todo-text ${todo.completed ? 'completed' : ''}`}
                    onClick={handleEdit} // Allow clicking text to edit
                    title="Click to edit"
                >
                    {todo.text}
                </span>
            )}

            <div className="actions">
                {/* We can add specific edit button if clear indication needed, 
            but click-to-edit is cleaner. Let's keep a delete button. */}
                <button
                    className="action-btn delete-btn"
                    onClick={() => onDelete(todo.id)}
                    title="Delete task"
                >
                    ✕
                </button>
            </div>
        </div>
    )
}

export default TodoItem
