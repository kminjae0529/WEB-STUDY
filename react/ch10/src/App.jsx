import { useState } from "react";
import "./app.css";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";

function App() {

    const CATEGORIES = [
        {
            id: 1,
            name: "전자기기",
        },
        {
            id: 2,
            name: "사무용품",
        },
        {
            id: 3,
            name: "식품",
        },
        {
            id: 4,
            name: "생활용품",
        },
    ];

    const EMPTY_FORM = {
        code: "",
        name: "",
        category: CATEGORIES[0].name,
        price: "",
        stock: "",
        regDate: "",
    };

    //테이블에 추가될 때 보여지는 상태, 상태가 변할 때 마다 함수가 호출이 된다 
    const [productObj, setProductObj] = useState({
        lastId: 4,
        products: [
            {
                id: 1,
                code: "P-001",
                name: "무선 마우스",
                category: "전자기기",
                price: 25000,
                stock: 120,
                regDate: "2026-11-02",
            },
            {
                id: 2,
                code: "P-002",
                name: "무선 마우스2",
                category: "생활용품",
                price: 25000,
                stock: 120,
                regDate: "2026-11-02",
            },
            {
                id: 3,
                code: "P-003",
                name: "무선 마우스3",
                category: "주방용품",
                price: 25000,
                stock: 120,
                regDate: "2026-11-02",
            },
            {
                id: 4,
                code: "P-004",
                name: "무선 마우스4",
                category: "전자기기",
                price: 25000,
                stock: 120,
                regDate: "2026-11-02",
            },
        ],
    });

    const [searchInput, setSearchInput] = useState(""); //inoput
    const [keyword, setKeyword] = useState("");         //키워드 상태를 안쓰면, 키보드를 하나 칠 때 마다 밑에 상품이 조회되는데, 그걸 상태로 대체함

    //화면 모드 
    const [mode, setMode] = useState("view");
    const [checkedIds, setCheckedIds] = useState([]);

    //mode : 문서 참조하면 이런 조건이 있음 
    const isFormEnabled = mode === "register" || (mode === "modify" && checkedIds.length === 1);

    const [form, setForm] = useState(EMPTY_FORM);   //입력창 

    const handleSearchInputOnKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearchOnClick();
        }
    }
    const handleSearchOnClick = () => {
        setKeyword(searchInput);
    }

    //여기가 제일 중요함 
    const filteredProducts = productObj.products.filter(p => p.code.includes(keyword) || p.name.includes(keyword) || p.category.includes(keyword));

    //reduce : 기존의 값 + 그다음 배열의 값 + .... / 연산을 중첩으로 시킬수 있음
    //매개변수 acc, cur 
    const totalAmount = filteredProducts.reduce((acc, cur) => acc + (cur.price * cur.stock), 0)

    const resetAll = () => {
        setMode("view");
        setCheckedIds([]);
        setForm(EMPTY_FORM);
    }

    const handleRegisterOnClick = () => {
        resetAll();
        setMode("register");
        setForm(prev => ({
            ...prev,
            code: "P-",
        }));
    }

    const handleModifyOnClick = () => {
        resetAll();
        setMode("modify");

    }

    const handleDeleteOnClick = () => {
        resetAll();
        setMode("delete");
        deleteProducts();

    }

    const handleConfirmOnClick = () => {
        if (mode === "register") {
            registerProduct();
        }else if(mode ==='delete'){
            deleteProducts();
        }else if(mode === 'modify'){
            modifyProduct();
        }
        resetAll();

    }

    const handleCancelOnClick = () => {
        resetAll();
    }

    const registerProduct = () => {
        setProductObj(prev => ({
            lastId: prev.lastId + 1,
            products: [
                ...prev.products,
                {
                    id: prev.lastId + 1,
                    ...form,
                }
            ]
        }));
    };
    const handleCheckOnChange = (productId) => {
        if (mode === "delete") {
            if (checkedIds.includes(productId)) {
                setCheckedIds(prev => prev.filter(pId => pId !== productId));
            } else {
                setCheckedIds(prev => [...prev, productId]);
            }
            return;
        }

        if (mode === "modify") {
            if(checkedIds.includes(productId)){
                setCheckedIds([]);
                setForm(EMPTY_FORM);
            }else { 
                setCheckedIds([productId])
                const {id, ...rest} = filteredProducts.find(p=>p.id === productId);
                setForm(rest)
            }
        }
    }

    const handleCheckAllOnClick = (e) => {
        if (e.target.checked) {
            setCheckedIds(filteredProducts.map(p => p.id));
        } else {
            setCheckedIds([]);
        }
    }

    //삭제버튼 -> 체크 박스 선택이 가능 -> 여기서 여러개 체크가 가능해야 해
    const deleteProducts = () => {
        setProductObj((prev) => ({
            ...prev,
            products: prev.products.filter(product => !checkedIds.includes(product.id))
        }))
    }

    const modifyProduct = ()=>{
        setProductObj(prev => ({
            ...prev,
            products:prev.products.map(p=> {
                if(p.id === checkedIds[0]){
                    return{
                        ...p,
                        ...form,
                    }
                }
                return p;
            })
        }))
    }

    return <div className="layout">
        <div className="container">
            <header>
                <nav>
                    <div className="header-button-group">
                        <div>
                            <button onClick={handleRegisterOnClick}>등록</button>
                            <button onClick={handleModifyOnClick}>수정</button>
                            <button onClick={handleDeleteOnClick}>삭제</button>
                        </div>

                        <div>
                            <button onClick={handleConfirmOnClick}>확인</button>
                            <button onClick={handleCancelOnClick}>취소</button>
                        </div>
                    </div>

                    <div>
                        <input type="text" value={searchInput} onKeyDown={handleSearchInputOnKeyDown} onChange={(e) => setSearchInput(e.target.value)} />
                        <button onClick={handleSearchOnClick}>조회</button>
                    </div>

                </nav>

                <ProductForm
                    form={form}
                    setForm={setForm}
                    disabled={!isFormEnabled}
                    categories={CATEGORIES}
                />
            </header>

            <ProductTable mode={mode} products={filteredProducts} totalCount={productObj.products.length} onCheck={handleCheckOnChange} onCheckAll={handleCheckAllOnClick} checkedIds={checkedIds} />
        </div>
    </div>

}
export default App;