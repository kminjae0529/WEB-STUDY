import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import TodoList from './TodoList';
createRoot(document.getElementById('root')).render(<TodoList/>)

function App() {
  const [lastId, setLastId] = useState(0);
  // 입력창 상태 2개
  const [text, setText] = useState("");
  const [when, setWhen] = useState("");

  // 목록 상태 1개
  const [todos, setTodos] = useState([]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  }

  const handleWhenChange = (e) => {
    setWhen(e.target.value);
  }

  const handleAddOnClick = () => {
    const newTodo1 = {
      id: lastId + 1,
      text: text,
      when: when,
    }
    setTodos([...todos, newTodo1]);
    setLastId(lastId + 1);
    setText("");   // 입력창 비우기
    setWhen("");
  }

  const hanldDeleteOnClick = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  return <>
    <h1>TODO리스트 정리</h1>

    <div>
      <label>할 일 입력창 : </label>
      <input
        type="text"
        value={text}
        onChange={handleTextChange}
        placeholder='오늘 할 일을 적어주세요'
      />
      <input
        type="text"
        value={when}
        onChange={handleWhenChange}
        placeholder='언제 할 건지 적어주세요'
      />
      <button onClick={handleAddOnClick}>추가하기</button>
      <button onClick={hanldDeleteOnClick}>삭제하기</button>
    </div>

    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.text} ({todo.when})
          <button onClick={() => hanldDeleteOnClick(todo.id)}>삭제하기</button>
        </li>
      ))}
    </ul>
  </>
}