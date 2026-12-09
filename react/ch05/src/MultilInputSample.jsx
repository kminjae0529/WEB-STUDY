import { useState } from "react";

function MultiInputSample(){
    const initValue = {
        username : "",
        password: "",
        name: "",
        email: "",
    }

    const[inputValue, setInputValue] = useState(initValue);

    const handleOnChange = (e) =>{
        setInputValue({
            ...inputValue,
            [e.target.name] : e.target.value,
        });
    }

    return <>
    <input type="text" name="username"  value={inputValue.username} onChange={handleOnChange}/>
    <input type="text" name="password" value={inputValue.password} onChange={handleOnChange}/>
    <input type="text" name="name" value={inputValue.name} onChange={handleOnChange}/>
    <input type="text" name="email" value={inputValue.email} onChange={handleOnChange}/>

    <button onClick={()=> {setInputValue(initValue)}}>초기화</button>

    <ul>
        <li>username: {inputValue.username}</li>
        <li>password: {inputValue.password}</li>
        <li>name: {inputValue.name}</li>
        <li>email: {inputValue.email}</li>
    </ul>
    </>
}

export default MultiInputSample;