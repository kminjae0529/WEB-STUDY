function Pt05() {

    // const axios = {
    //     post: (URL, data) => { return new Pormise() }
    // }

    const axios = {
        post: async (url, data) => {
            const response = await fetch(url, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "content-type": "application/json",
                }
            })

            const responseJson = await response.json();

            return {
                config: {},
                data: null,
                status: 200,
                statusText: "",
                duration: 0,
                headers: {},
                request: null,
            }
        },
    }

    const handleRegisterOnClick = () => {
        axios.post("aaa", {}).then(r => console.log(r));
    }

    return <>

        <button onClick={handleRegisterOnClick}>등록</button>

    </>
}

export default Pt05;