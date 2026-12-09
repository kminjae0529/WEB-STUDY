/* eslint-disable no-unused-vars, react-refresh/only-export-components */
import { createRoot } from 'react-dom/client'
import { Fragment, useState } from 'react'
import InputSample from './InputSample';
import MultiInputSample2 from './MultiInputSample2';
import MultiInputSample3 from './MultiInputSample3';
import MultiInputSample4 from './MultiInputSample4';


createRoot(document.getElementById('root')).render(<App3 />)

// const username = [usernameValue, () => { }];
// console.log(username[0]);
// username[1]();

// const countState = useState(0);
// const countValue = countState[0];
// const setCountValue = countState[1];

function App4() {

  let nums = [10, 20, 30, 40];

  //MAP : 새로운 배열(새로운 주소)가 생성, 반복이 돌면서 함수 호출을 함 , map은 전체 치환 
  nums = nums.map(n => {
    if (n === 20) {
      return 50;
    }
    return n;
  })
  console.log(nums);  // 10(0) 50(1) 30(2) 40(3)
  return <></>
}

function App3() {


  //map내부에서는 동일한 키값명이 있을 수 없음, 같은 키 값이 두개가 있다면 밑에 있는게 덮어쓰임
  const e = {
    target: {
      name: "username",
      value: "test1111",
    }
  }

  let user = {
    username: "test",
    password: "1234",
    name: "강민재",
  }

  user = {
    ...user,
    username: "test1234",
  }

  user = {
    ...user,
    [e.target.name]: e.target.value,
  }
  console.log(user);
  return <></>
}

function App2() {
  const [username, setUsername] = useState("test1234");
  const [password, setPassword] = useState("12341234");

  const handleResetOnClick = () => {
    setUsername("");
    setPassword("");
  }

  return <Fragment>
    {username}, {password}
    <button onClick={handleResetOnClick}>Reset</button>
    <InputSample></InputSample>
    <MultiInputSample2></MultiInputSample2>
  </Fragment>
}


//값이 바뀌면 함수를 재호출
//상태값, setter
function App() {
  let count = 200;

  const [countValue, setCountValue] = useState(0);
  //useState를쓰면 배열을 반환함

  const handleUpOnClick = () => {
    count++;
    console.log(count);
  }

  const handleUpOnClick2 = () => {
    setCountValue(countValue + 1);
  }

  const handleUpOnClick3 = () => {
    setCountValue(countValue - 1);
  }

  console.log("함수 재호출")

  return <>
    <h1>{count}</h1>
    <button onClick={handleUpOnClick}>+1</button>

    <h1>{countValue}</h1>
    <button onClick={handleUpOnClick2}>+1</button>
    <button onClick={handleUpOnClick3}>-1</button>

  </>
}
