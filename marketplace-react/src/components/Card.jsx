// Картка-панель категорії. Props: title, icon, image (необов'язково), href
function Card({ title, icon, image, href = "#catalog" }) {
  // Фото підставляється через CSS-змінну --img (як у версії на чистому HTML)
  const style = image ? { "--img": `url('${image}')` } : undefined;

  return (
    <a className="category" href={href} style={style}>
      <svg className="icon category__icon" aria-hidden="true">
        <use href={`#icon-${icon}`} />
      </svg>
      <span className="category__label">{title}</span>
    </a>
  );
}

export default Card;
