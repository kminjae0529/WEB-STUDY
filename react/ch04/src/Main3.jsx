function Main3(){
    //조건부 랜더링 : 참이면 보이고, 아니면 안보임
    const isShow = true;

    console.log(true && 10);
    console.log(false && 1 && 10);
    console.log(false|| 1 || 10);
    console.log(false && 1 && 10);

    return <>
    {isShow ? <h1>보임</h1> : <></>}
    {isShow && <h1>보임</h1>}
    </>
}

export default Main3;