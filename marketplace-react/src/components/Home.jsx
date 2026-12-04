import Card from "./Card";

const brands = ["Apple", "Samsung", "Sony", "Lenovo", "ASUS", "Xiaomi", "Logitech", "JBL"];

function Home({ categories }) {
  return (
    <section id="home" className="home">
      <h2 className="visually-hidden">Категорії товарів</h2>

      <div className="categories">
        {categories.map((category) => (
          <Card key={category.id} {...category} />
        ))}
      </div>

      <div className="brands" aria-label="Бренди на платформі">
        <ul className="brands__track">
          {brands.map((brand) => (
            <li key={brand}>{brand}</li>
          ))}
          {/* Дублікат для безшовної прокрутки */}
          {brands.map((brand) => (
            <li key={`${brand}-copy`} aria-hidden="true">
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Home;
