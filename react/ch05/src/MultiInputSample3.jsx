import { useState } from "react";

function MultiInputSample3() {
    //구현순서 : 입력 3개를 받고, 그 입력받은 값을 체크를 한 것만 출력 
    //입력창 상태1, 체크박스 상태1, 총계 상태 1 
    //전부 아래에 화면이 바뀌는거니까 상태를 각각 지정해야 함 
    //입력하는 상태 필요, 값이 저장되어 전달되는 상태 필요
    const initBox = {
        num1: "",
        num2: "",
        num3: "",
    }

    const initCheck = {
        num1: false,
        num2: false,
        num3: false,
    }

    const [inputValue, setInputValue] = useState(initBox) // 값 쓰기 
    const [checkValue, setCheckValue] = useState(initCheck)   //체크박스 
    const [price, setPrice] = useState(0) // 값 전달

    const handleOnChange = (e) => {
        setInputValue({
            ...inputValue,
            [e.target.name]: e.target.value,

        })
    }

    //체크박스 유무를 결정하는데 어떻게 true, false..? 
    const handleCheckOnClick = (e) => {
        setCheckValue({
            ...checkValue,
            [e.target.name]: e.target.checked
        })
    }

    function handlePlusOnClick() {
        let sum = 0;
        if (checkValue.num1) sum = sum + Number(inputValue.num1);
        if (checkValue.num2) sum = sum + Number(inputValue.num2);
        if (checkValue.num3) sum = sum + Number(inputValue.num3);
        setPrice(sum);
        setInputValue(initBox);
        setCheckValue(initCheck);
    }
    //  Input에서 value는 type이 text일 때, checkBox이면 checkedㅇ로 진행 
    return <>

        <input type="checkbox" name="num1" checked={checkValue.num1} onChange={handleCheckOnClick} />
        <input type="text" name="num1" value={inputValue.num1} onChange={handleOnChange} />

        <input type="checkbox" name="num2" checked={checkValue.num2} onChange={handleCheckOnClick} />
        <input type="text" name="num2" value={inputValue.num2} onChange={handleOnChange} />

        <input type="checkbox" name="num3" checked={checkValue.num3} onChange={handleCheckOnClick} />
        <input type="text" name="num3" value={inputValue.num3} onChange={handleOnChange} />

        <button onClick={handlePlusOnClick}>합산</button>

        <h1>합계 : {price}</h1>
    
    </>
}

export default MultiInputSample3;