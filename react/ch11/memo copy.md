# 확인 필요 

    //버튼 눌렀을 떄 핸들러 함수 
     const handleRequestOnClick = () => {

        //foundUser에서 유저 배열에서 find(u => u.name === params.name)
        //유저 배열에 있는 이름과, 입력창에서 입력한 이름이 일치한게 있는지 확인
        //여기서 form은 입력창에서 이벤트가 일어날 때 handleOnChange에 사용되는 상태
        
        req({ name: form }).then(resp => {
            alert(`상태코드: ${resp.status}
${resp.message}`);
            setServerData(resp.data);
        });
    }
        

    //프로미스 객체를 반환
    async function req(params){
    const users = [
        {
            name: "김준일",
            age: 33,
            address: "부산진구",
        },
        {
            name: "김준이",
            age: 34,
            address: "동래구",
        },
        {
            name: "김준삼",
            age: 35,
            address: "남구",
        },
    ]

     ⭐️ 질문 사항 : .then(resp) 매개변수 resp는 
     if조건문 안에 있는 return 값인가요 ..?

    const foundUser = users.find(u => u.name === params.name);
    if (!foundUser) {
        return {
            status: 404,
            message: "존재하지 않는 사용자입니다.",
            data: null,
        }
    }

    return {
        status: 200,
        message: "사용자 정보를 찾았습니다.",
        data: foundUser,
    }
}