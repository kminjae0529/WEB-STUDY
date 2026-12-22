import axios from "axios";

function Pt04() {
    const handleRegisterOnCLick = () => {
        //POST : 요청날릴 URL 주소, 내부 값들 , DTO에서 정의된 순서와 동일해야 함
        //POST의 매개변수 : url, data, config
        axios.post("http://localhost:8080/api/users",
            {
                username: "test03",
                password: "001152",
                name: "강민재3",
                email: "test02@gmail.com",
            }).then(p => console.log(p.data));
    }

    const handleRegisterOnCLick2 = () => {
        //POST : 요청날릴 URL 주소, 내부 값들 , DTO에서 정의된 순서와 동일해야 함
        axios.post("http://localhost:8080/api/posts",
            {
                userId: 1,
                title: "첫글",
                content: "안녕하세요 프론트에서 얻은 데이터값 백엔드에 넘기기",
            }).then(c => console.log(c))
    }

    const handlePostSearchOnClick = async () => {
        const response = await axios.get("http://localhost:8080/api/posts",
            {
                params: {
                    id: 1,
                    title: "스프링부트",
                    content: "너무 어렵다",
                }
            }
        );

    }

    //get의 매개변수 url, config
    //백엔드
    const handleSearchOnClick = async () => {
        const response = await axios.get("http://localhost:8080/api/users",
            {
                params: {
                    page: 1,
                    rowCount: 30,
                },
            }
        );
        console.log(response);
    }


    //다건 조회 : 리스트, 배열로 리턴돼서 돌아올거임
    const handleSearchOnClick2 = async () => {
        const response = await axios.get(`http://localhost:8080/api/users?page=${2}&rowCount=${12}`
        );
        console.log(response);
    }

    //단건 조회 
    const handleSearchOnClick3 = async () => {
        const userId = 10
        const response = await axios.get(`http://localhost:8080/api/users/${userId}`
        );
        console.log(response);
    }


    return <>
        <button onClick={handleRegisterOnCLick}>등록</button>
        <button onClick={handleRegisterOnCLick2}>등록2</button>

        <button onClick={handleSearchOnClick}>조회</button>
        <button onClick={handleSearchOnClick2}>조회2</button>
        <button onClick={handleSearchOnClick3}>조회3</button>

        <button onClick={handlePostSearchOnClick}>Post 조회키 </button>
    </>
}

export default Pt04;