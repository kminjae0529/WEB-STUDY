import { useState } from "react";
import "./toolbar.css";
import "./productform.css";

function Toolbar() {
    const [searchInput, setSearchInput] = useState("");

    // 등록 버튼
    const handleRegisterOnClick = () => {
        alert("등록되었습니다.");
    };

    // 수정 버튼
    const handleModifyOnClick = (e) => {
        
    };

    // 삭제 버튼
    const handleDeleteOnClick = (e) => {

    };

    // 확인 버튼
    const handleConfirmOnClick = (e) => {

    };

    // 취소 버튼
    const handleCancelOnClick = (e) => {

    };

    // 조회 버튼
    const handleSearchOnClick = (e) => {
        
    };

    const handleSearchInputOnChange = (e) => {
        setSearchInput(e.target.value);
    };

    return <>
        <div className="toolbar">
            <button onClick={handleRegisterOnClick}>등록</button>
            <button onClick={handleModifyOnClick}>수정</button>
            <button className="btn-danger" onClick={handleDeleteOnClick}>삭제</button>
            <span className="toolbar-divider" />
            <button className="btn-primary" onClick={handleConfirmOnClick}>확인</button>
            <button onClick={handleCancelOnClick}>취소</button>

            <div className="toolbar-search">
                <input
                    type="text"
                    name="searchInput"
                    value={searchInput}
                    onChange={handleSearchInputOnChange}
                    placeholder="상품코드, 상품명, 분류 검색"
                />
                <button onClick={handleSearchOnClick}>조회</button>
            </div>
        </div>

        <fieldset className="product-form">
            <div className="form-row">
                <div className="form-field">
                    <label>상품코드 *</label>
                    <input type="text" name="code" placeholder="P-000"/>
                </div>
                <div className="form-field">
                    <label>상품명 *</label>
                    <input type="text" name="name" placeholder="상품명을 입력해주세요"/>
                </div>
                <div className="form-field">
                    <label>분류</label>
                    
                    <select name="" id="">
                        <option value="선택">선택</option>
                        <option value="TLqkf" >전자기기</option>
                        <option value="TLqkf" >사무용품</option>
                        <option value="TLqkf" >식품</option>
                        <option value="TLqkf" >생활용품</option>
                    </select>
                </div>
            </div>

            <div className="form-row">
                <div className="form-field">
                    <label>단가</label>
                    <input type="text" name="price" />
                </div>
                <div className="form-field">
                    <label>재고</label>
                    <input type="text" name="stock" />
                </div>
                <div className="form-field">
                    <label>등록일</label>
                    <input type="date" name="regDate" />
                </div>
            </div>
        </fieldset>
    </>
}

export default Toolbar;
