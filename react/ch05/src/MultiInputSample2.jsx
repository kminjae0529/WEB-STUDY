import { useState } from "react";

function MultiInputSample2() {

    const initValue = {
        productName: "",
        quantity: "",
        price: "",
    }

    const [inputValue, setInputValue] = useState(initValue);    //변하는 값 
    const [product, setProduct] = useState(initValue);          //저장되는 값 

        //input 기능 당 1개씩 만들기(입력, 저장 등등 )
       const handleOnChange = (e) => {
        const {name, value} = e.target;
        //map내부에서는 동일한 키값명이 있을 수 없음, 같은 키 값이 두개가 있다면 밑에 있는게 덮어쓰임
        setInputValue({
            ...inputValue,
            [name]: value,
        });
    };

    const handleChangeOnClick = () => {
        setInputValue(initValue);
        setProduct(inputValue);  
      };
    
    return <>  
        <input type="text" name="productName" value={inputValue.productName} onChange={handleOnChange} placeholder="productName" />
        <input type="text" name="quantity" value={inputValue.quantity} onChange={handleOnChange} placeholder="quantity" />
        <input type="text" name="price" value={inputValue.price} onChange={handleOnChange} placeholder="price" />
        <button onClick={handleChangeOnClick}>확인</button>

        <ul>
            <li>productName :{product.productName}</li>
            <li>quantity: {product.quantity}</li>
            <li>price:{product.price}</li>
        </ul>
    </>
}

export default MultiInputSample2;