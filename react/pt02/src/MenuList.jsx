function MenuList({ menus, category }) {
  const filteredMenus =
    category === "전체"
      ? menus
      : menus.filter((m) => m.category === category);

  return (
    <div>
      <h3>현재 카테고리: {category}</h3>
      <ul>
        {filteredMenus.map((m) => (
          <li key={m.id}>{m.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default MenuList;