import axios from "axios";
import { useState } from "react";

function Pt06() {

    const [inputValue, setInputValue] = useState({
        productName: "",
        quantity: "",
        price: ""
    });

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        setInputValue(prev => ({
            ...prev,
            [name]: value
        }));
    }

    //강사님 코드 
    const handleOnClick = async()=> {
        const response = await axios.post("http://localhost:8080/api/products", {
            productName:"",
            quantity:"",
            price:"",
        })
    }

    const handleRegisterOnClick = () => {
        axios.post("http://localhost:8080/api/products", inputValue).then(r => console.log(r.data
        ))
    }

    return <>
        <input type="text" name="productName" value={inputValue.productName} onChange={handleOnChange} />
        <input type="text" name="quantity" value={inputValue.quantity} onChange={handleOnChange} />
        <input type="text" name="price" value={inputValue.price} onChange={handleOnChange} />
        <button onClick={handleRegisterOnClick}>저장</button>

    </>
}

export default Pt06;