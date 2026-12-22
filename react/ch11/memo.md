# ch11 필기 메모장

## 오늘 배운 내용
- {serverData2?.message} => 객체는 주소고 안에 여러 요소가 있음
   serverData2가 null이면, 메모리 참조가 불가능
   참조할 수 없는 값이면 참조, 아니면 안해 

- Promise : 비동기, 클래스
- async를 함수 앞에 붙히면 프로미스 객체로 빈환됨 
- then()은 promise.then, 즉 then은 promise 내장에 있는 함수임 

-  then : resovle가 호출이 일어나면, 예약걸어두는거임 

const p1 = new Promise((resolve, reject) => {
    resolve("성공!"); // 성공 결과를 then으로 넘김
});

p1.then(result => {
    console.log(result); // "성공!"
});

    //객체로 표현
    new Promise(rs => rs(30)).then(r => console.log(a1 + r));
    console.log(a1 + 40);

    //함수로 표햔 
    const ap = async () => { return 50; };
    ap().then(r => console.log(a1 + r));

- await : async로 정의된 함수 내부에서만 사용 할 수 있읍
          프로미스안에 await을 달아주면, then 내부에 매개변수를 리턴해줌 

## 핵심 개념 정리
### useEffect
- 1. 무조건 실행되는 것임 : 리턴 이후 
- 2. 단, 뒤에 의존성에 의해서 1번만 실행, 누를때마다 실행, 하나의 상태가 변했을 때 작동할 때 
     이렇게 3가지 상태로 나뉨 
- 3. 마운트 : 조립한다는 뜻이고, useEffect에서는 컴포넌트 조립이 완료되면 마지막에 조립,
     그래서 마지막에 실행되는거임 
- 4. 함수의 매개변수에 함수를 전달 => callback 함수 


### 비동기 (async / Promise / .then)
- 함수 앞에 async를 붙히면 promise를 리턴 
- then은 무조건 한 번 객체를 리턴함 
- reslove가 있을 때 then이 작동 

## 코드 메모
```

```

## 헷갈렸던 부분 / 질문
- 코드동작
1. 상태초기화 : 현재 상태가 어떤 값을 가지고 있는지가 중요함 
2. 유즈 이팩트 실행 -> 마운트 되었을 떄 실행될 코드 적어놓음 , 중요한게 내부 로직은 작동하는거 아님 
3. 입력창에 하나 입력하는 순간 위에서 부터 실행, 콜백함수에 의해서
4. 리턴될 때 유즈 이팩트가 실행될것이다.
5. 프로미스의 리턴값을 then
6. 실행되면 , serverData에서는 {data}가 들어감 바뀜, 여기서 데이터는 users임 
7. severData 에는 user, severData2에는 req2의 리턴값이 들어감 