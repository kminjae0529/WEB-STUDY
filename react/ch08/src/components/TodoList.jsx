import { useState } from "react";
import "./todolist.css";
import { FaPen, FaCheck } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoMdClose } from "react-icons/io";

function TodoList({ todoObj, setTodoObj }) {

    const [modificationId, setModificationId] = useState(0); // 0이면 읽기모드, 해당 todo.id면 그 줄만 수정모드
    const [editValue, setEditValue] = useState("");

    const handleCompleteOnChange = (e, todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo => {
                if (todo.id === todoId) {
                    return {
                        ...todo,
                        isComplete: e.target.checked,
                    };
                }
                return todo;
            }),
        }));
    }
    

    const handleDeleteOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.filter(todo => todo.id !== todoId),
        }));
    }

    const handleEditOnClick = (todo) => {
        setModificationId(todo.id);
        setEditValue(todo.content);
    }

    const handleEditConfirmOnClick = (todoId) => {
        setTodoObj((prev) => ({
            ...prev,
            todos: prev.todos.map(todo =>
                todo.id === todoId ? { ...todo, content: editValue } : todo
            ),
        }));
        setModificationId(0);
    }


    const handleEditCancelOnClick = () => {
        setModificationId(0);
    }

    return <ul className="todo-list">
        {
            todoObj.todos.map(todo => (
                <li key={todo.id}>
                    {modificationId !== todo.id
                        ? <label>
                            <input type="checkbox" checked={todo.isComplete} onChange={(e) => handleCompleteOnChange(e, todo.id)} />
                            <p>{todo.content}</p>
                            <div>
                                <button onClick={() => handleEditOnClick(todo)}><FaPen /></button>
                                <button onClick={() => handleDeleteOnClick(todo.id)}><MdDelete /></button>
                            </div>
                        </label>
                        : <label>
                            <input
                                type="text"
                                value={editValue}
                                onChange={(e) => setEditValue(e.target.value)}
                            />
                            <div className="confirm-buttons">
                                <button onClick={() => handleEditConfirmOnClick(todo.id)}><FaCheck /></button>
                                <button onClick={handleEditCancelOnClick}><IoMdClose /></button>
                            </div>
                        </label>}
                </li>

            ))
        }
    </ul>
}

export default TodoList;