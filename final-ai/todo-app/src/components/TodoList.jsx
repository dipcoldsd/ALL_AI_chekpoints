import TodoItem from './TodoItem'
import '../App.css'

function TodoList({ todos, onDelete, onToggle, onEdit }) {
    if (todos.length === 0) {
        return <div className="empty-state">No tasks yet. Add one above!</div>
    }

    return (
        <div className="todo-list">
            {todos.map(todo => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onEdit={onEdit}
                />
            ))}
        </div>
    )
}

export default TodoList
