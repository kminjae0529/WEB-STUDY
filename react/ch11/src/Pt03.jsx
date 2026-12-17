function Pt03() {
    // const p1 = new Promise(); 
    // p1.then();

    // const obj = {
    //     p2:new Promise(),
    // }

    // const obj2 = [new Promise(), new Promise()];

    // new Promise().then();
    // new Promise().then().then();

    // (async () => { })().then();

    // () => new Promise()().then();

    const a1 = 10;

    console.log(a1 + 20);
    //객체로 표현
    new Promise(rs => rs(30)).then(r => console.log(a1 + r));
    console.log(a1 + 40);


    //함수로 표햔 
    const ap = async () => { return 50; };
    ap().then(r => console.log(a1 + r));
    console.log(a1 + 60);

    const req2 = async () => {
        const r1 = await new Promise();
        console.log(r1 + a1);

        const r2 = await ap();
        console.log(r2 + a1);
        const r3 = await req();
        console.log(r3 + a1);
    }

    req2();

    return <></>
}

export default Pt03;