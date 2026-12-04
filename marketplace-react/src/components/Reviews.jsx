import { useEffect, useState } from "react";

// Власні тексти відгуків (ті самі, що в script.js)
const customReviews = [
  { author: "Олена К.", text: "Купила планшет у хорошому стані, продавець відповів одразу. Дуже зручний сайт." },
  { author: "Андрій М.", text: "Швидко продав ноутбук, оголошення додав за кілька хвилин. Рекомендую." },
  { author: "Ірина С.", text: "Зручний каталог і зрозумілі ціни. Навушники прийшли в день замовлення." },
];

function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;

    async function loadReviews() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=3"
        );
        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`);
        }

        const posts = await response.json();
        if (cancelled) return;

        setReviews(
          posts.map(
            (post, index) =>
              customReviews[index] || { author: post.title, text: post.body }
          )
        );
        setStatus("ready");
      } catch (error) {
        console.error("Не вдалося завантажити відгуки:", error);
        if (!cancelled) setStatus("error");
      }
    }

    loadReviews();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <p
        className={status === "error" ? "form-message error" : "form-message"}
        role="status"
        aria-live="polite"
      >
        {status === "loading" && "Завантаження відгуків…"}
        {status === "error" && "Не вдалося завантажити відгуки. Перевірте з'єднання."}
      </p>

      <div className="reviews-list">
        {reviews.map((review) => (
          <article key={review.author} className="review">
            <h3>{review.author}</h3>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
    </>
  );
}

export default Reviews;
