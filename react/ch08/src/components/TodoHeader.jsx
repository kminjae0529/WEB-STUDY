import { useState } from "react";
import "./todoheader.css"

function TodoHeader({ setTodoObj }) {
    const [todoForm, setTodoForm] = useState('');

    const handleTodoFormOnChange = (e) => {
        if (e.target.value.length > 25) {
            return;
        }
        setTodoForm(e.target.value);
    }

    const handleSubmitOnClick = () => {
        // const newId = todoObj.lastId + 1;
        // const newTodo = {
        //     id: newId,
        //     content: todoForm,
        //     isComplete: false,
        // }
        // const newTodos = [...todoObj.todos, newTodo];
        // setTodoObj({
        //     lastId: todoObj.lastId + 1,
        //     todos: [...todoObj.todos, {
        //         id: newId,
        //         content: todoForm,
        //         isComplete: false,
        //     }],
        // });

        //매개변수로 상태값이 전달되는거임, 이렇게만 해줘도 상태값이 변함 
        setTodoObj((prev) => ({
            lastId: prev.lastId + 1,
            todos: [
                ...prev.todos,
                {
                    id: prev.lastId + 1,
                    content: todoForm,
                    isComplete: false,
                },
            ],
        }));
        setTodoForm('');
    }

    const handleTodoFormEnterOnKeyDown = (e) => {
        if (e.nativeEvent.isComposing) return; // 맥 한글 입력 시 엔터 2번 들어가는 현상 방지
        if (e.key === "Enter") {
            handleSubmitOnClick();
        }
    }
    //map ? 
  

    return <div className="todo-header">
        <input type="text"
            placeholder="내용을 입력해주세욧(최대25자)"
            value={todoForm}
            onChange={handleTodoFormOnChange}
            onKeyDown={handleTodoFormEnterOnKeyDown} />
        <button onClick={handleSubmitOnClick}>추가</button>
    </div>
}

export default TodoHeader;