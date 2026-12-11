import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import MenuList from './MenuList';
import CategoryButtons from './CategoryButtons';

createRoot(document.getElementById('root')).render(<App1 />)

function App1() {
  

  const [inputValue, setInputValue] = useState('');
  const [todos, setTodos] = useState([]);

  const handleOnChange = (e)=>{
    setInputValue(e.target.value);
  }
  

  const handleCreateOnClick = (e)=>{
    setTodos([
      ...todos,
      inputValue
    ]);
    setInputValue('');
  }

  return <>
    <h1>TODO리스트</h1>
    <div>
      <label>입력 : </label>
      <input type="text"  name='todoInput' value={inputValue} onChange={handleOnChange} placeholder='TODO리스트를 적어주세요!'/>
      <button onClick={handleCreateOnClick}>추가</button>
    </div>

    <ul>
        {todos.map((todo, index)=> (
          <li key={index}>{todo}</li>
        ))}
    </ul>

  </>
}


function App() {
  const menus = [
    { id: 1, name: "아메리카노", category: "음료" },
    { id: 2, name: "아이스티", category: "음료" },
    { id: 3, name: "치즈케이크", category: "디저트" },
    { id: 4, name: "초코쿠키", category: "디저트" },
    { id: 5, name: "돌차라떼", category: "음료" },
  ];

  const [category, setCategory] = useState("전체");

  return <>
    <CategoryButtons setCategory={setCategory} />
    <MenuList menus={menus} category={category} />
  </>
}