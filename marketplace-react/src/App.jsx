import IconSprite from "./components/IconSprite";
import Header from "./components/Header";
import Home from "./components/Home";
import Section from "./components/Section";
import GymPromo from "./components/GymPromo";
import ProductTable from "./components/ProductTable";
import Reviews from "./components/Reviews";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

// Масив категорій: кожен об'єкт стає однією карткою-панеллю (компонент Card)
const categories = [
  { id: 1, title: "Смартфони", icon: "phone" },
  { id: 2, title: "Ноутбуки", icon: "laptop" },
  { id: 3, title: "Навушники", icon: "headphones" },
  { id: 4, title: "Гаджети", icon: "watch" },
];

// Масив товарів: кожен об'єкт стає одним рядком таблиці каталогу
const products = [
  { id: 1, title: "Смартфон", text: "Смартфон у хорошому стані.", price: 67000, icon: "phone" },
  { id: 2, title: "Ноутбук", text: "Ноутбук для геймінгу.", price: 6700, icon: "laptop" },
  { id: 3, title: "Планшет", text: "Планшет для навчання.", price: 9500, icon: "tablet" },
  { id: 4, title: "Навушники", text: "Бездротові навушники.", price: 2300, icon: "headphones" },
  { id: 5, title: "Смарт-годинник", text: "Годинник із GPS.", price: 3100, icon: "watch" },
  { id: 6, title: "Клавіатура", text: "Механічна клавіатура.", price: 1800, icon: "keyboard" },
  {
    id: 7,
    title: "Фітнес-клуб Animal Gym",
    text: "Групові тренування, перше заняття.",
    price: 450,
    icon: "dumbbell",
    href: "animal-gym.html",
  },
];

function App() {
  return (
    <>
      <IconSprite />
      <Header />
      <Home categories={categories} />

      <main>
        <Section id="catalog" title="Каталог товарів">
          <GymPromo />
          <ProductTable products={products} />
        </Section>

        <Section id="reviews" title="Відгуки">
          <Reviews />
        </Section>

        <Section id="sell" title="Продати товар" className="panel">
          <p>Незабаром тут можна буде додавати власні оголошення.</p>
          <button className="btn btn--primary" type="button">
            Додати оголошення
          </button>
        </Section>

        <Section id="about" title="Про нас" className="panel">
          <p>
            MarketPlace — навчальний проєкт онлайн-платформи для купівлі та
            продажу товарів.
          </p>
          <button className="btn btn--secondary" type="button">
            Дізнатися більше
          </button>
        </Section>

        <Section id="contacts" title="Контакти" className="panel">
          <p>Зв'яжіться з адміністрацією MarketPlace.</p>
          <ContactForm />
        </Section>
      </main>

      <Footer />
    </>
  );
}

export default App;
