import { useEffect } from "react";
import { useState } from "react";

function Pt01() {

    const [like, setLike] = useState(0);
    const [like2, setLike2] = useState(0);
    const [result, setResult] = useState(0);

    const handleLikeOnClick = () => {
        setLike(prev => prev + 10);

    }

    const handleLikeOnClick2 = () => {
        setLike2(prev => prev + 100);
    }

    //무조건 한 번 실행 
    useEffect(() => {
        setResult(like);
        return;
    }, [like])

    useEffect(() => {
        setResult(like2);
        return;
    }, [like2])


    return <>
        <button onClick={handleLikeOnClick}>좋아요1</button>
        <h1>like count : {like}</h1>
        <button onClick={handleLikeOnClick2}>좋아요2</button>
        <h1>like count2 : {like2}</h1>
        <h1>like sum : {result} </h1>

    </>
}

export default Pt01;