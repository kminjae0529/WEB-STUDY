import { Fragment } from "react";
import Main2 from "./Main2";
import Main3 from "./Main3";
import Main4 from "./Main4";

function App() {
    //모듈화 : 하나의 코드안에 분리하는거, 객체지향 프로그래밍처럼 했던거임 
    // 컴포넌트 하나 당 파일하나 만들어야 함, 함수몀과 동일한 파일명 지어야 함, export도 추가 해야 함()
    return <Fragment>
        <h1>test1</h1>
        <h2>test2</h2>
        <Main2 />
        <Main3 />
        <Main4 isShow page={1}/>
    </Fragment>
    //속성명을 적읍 기본 True, 안적으면 False 
    //Fragment : 쓸데 없는 div, 다른 태그들로 안감싸도 됨 
}

//export 되더라도, main에서 as가 가능함 단, 대문자여야 함 구분해야하기때문에(일반태그랑)
export function App2() {
    return <></>
}

export function App3() {
    return <></>
}


//디폴트를 하면, main에서 다르게 컴포넌트 이름을 바꿔도 as가 자동으로 먹음
export default App;