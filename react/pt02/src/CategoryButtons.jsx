function CategoryButtons({ setCategory }) {
  return <>
    <button onClick={() => setCategory("전체")}>전체</button>
    <button onClick={() => setCategory("음료")}>음료</button>
    <button onClick={() => setCategory("디저트")}>디저트</button>
  </>
}

export default CategoryButtons;