function ProductTable() {

    const handleCheckedOnClick = (e) => {
        
    }

    return <>
        <table >
            <thead>
                <tr>
                    <th>번호</th>
                    <th>상품코드</th>
                    <th>상품명</th>
                    <th>분류</th>
                    <th>단가</th>
                    <th>재고</th>
                    <th>재고금액</th>
                    <th>등록일</th>
                </tr>
            </thead>

            <input type="checkbox" checked={handleCheckedOnClick} />

            <tbody>
                <tr>1</tr>
                <tr>2</tr>
                <tr>3</tr>
                <tr>4</tr>
            </tbody>
        </table>

    </>
}

export default ProductTable;
