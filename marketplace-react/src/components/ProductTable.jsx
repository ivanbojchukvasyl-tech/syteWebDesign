import ProductRow from "./ProductRow";

function ProductTable({ products }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <caption className="visually-hidden">Каталог товарів і послуг</caption>
        <thead>
          <tr>
            <th scope="col">Товар</th>
            <th scope="col">Опис</th>
            <th scope="col">Ціна</th>
            <th scope="col">
              <span className="visually-hidden">Дія</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <ProductRow key={product.id} {...product} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
