import { useState } from "react";
import "./todolist.css";
function TodoList() {

    const [lastId, setLastId] = useState(0);    //배열로 만들어졌기 때문에, 아이디로 삭제해야 해서 상태 하나 샡성
    const [inputValue, setInputValue] = useState({ content: '', time: '' });   //입력상태 
    const [todos, setTodos] = useState([]);     //값 저장

    const handleOnChange = (e) => {
        const { name, value } = e.target
        setInputValue({ ...inputValue, [name]: value });
    }

    //추가 : 새로운 객체 하나 만들고, 기존 배열에 새로운 객체 추가
    const handleCreateOnClick = () => {
        const newTodo = {
            id: lastId + 1,
            content: inputValue.content,
            time: inputValue.time,
        }; 
        setTodos([...todos, newTodo]);
        setLastId(lastId+1);


        alert(`등록되었습니다\n
오늘 할 일 :${inputValue.content}\n
진행시간${inputValue.time}`)
    }

    return <>
        <h1>TODO리스트</h1>

        <div>
            <label>할 일 입력 : </label>
            <input type="text" name="content" value={inputValue.content} onChange={handleOnChange} placeholder="할 일을 입력해주세요 !" />
        </div>

        <div>
            <label>시간 : </label>
            <input type="text" name="time" value={inputValue.time} onChange={handleOnChange} placeholder="시간을 입력해주세요 !" />
        </div>

        <button onClick={handleCreateOnClick}>등록하기</button>

           <ul>
            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.content} ({todo.time})
                </li>
            ))}
        </ul>
    </>
}

export default TodoList;