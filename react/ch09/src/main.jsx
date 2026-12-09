import { useState } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')).render(<App />)

function App() {
  const [inputValue, setInputValue] = useState('');   //입력값
  const [inputList, setInputList] = useState([]);     //저장값 


  const handleSubmitOnClick = (e) => {
    setInputList([
      ...inputList, inputValue
    ])
    alert('내용 :' + inputValue);
    setInputValue('');
  }

  const handleOnChange = (e) => {
    setInputValue(e.target.value);
  }

  const handleCreateOnClick = (e) => {
    setInputList([...inputList, inputValue]);
    setInputValue('');
  };

  const handleDeleteOnClick = () => {
    const deleteNum = Number(inputValue);
    setInputList(inputList.filter((item, index) => index + 1 !== deleteNum));
    setInputValue('');
  };

  return <>
    <div>
      <h1>TODO리스트</h1>
    </div>

    <div>
      <input type="text" value={inputValue} onChange={handleOnChange} />
      <button onClick={handleSubmitOnClick}>제출</button>
      <button onClick={handleCreateOnClick}>추가</button>
      <button onClick={handleDeleteOnClick}>삭제</button>
    </div>

    <div>
      <ul>
          {
            inputList.map((item, index) => (
              <li key={index}>{index + 1}. {item}</li>
            ))
          }
      </ul>
    </div>

  </>
}