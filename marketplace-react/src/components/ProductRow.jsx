// Один рядок таблиці. Props: title, text, price, icon, href (необов'язково)
function ProductRow({ title, text, price, icon, href }) {
  return (
    <tr>
      <td className="data-table__title" data-label="Товар">
        <span className="data-table__item">
          <svg className="icon" aria-hidden="true">
            <use href={`#icon-${icon}`} />
          </svg>
          {title}
        </span>
      </td>
      <td data-label="Опис">{text}</td>
      <td className="data-table__price" data-label="Ціна">
        {price} грн
      </td>
      <td className="data-table__action">
        {href ? (
          <a className="btn btn--primary" href={href}>
            Записатися
          </a>
        ) : (
          <button type="button" className="btn btn--primary">
            Деталі
          </button>
        )}
      </td>
    </tr>
  );
}

export default ProductRow;
