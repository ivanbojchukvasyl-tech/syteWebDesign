// Велика картка Animal Gym. Фото кладіть у public/images/animal-gym.jpg
function GymPromo() {
  return (
    <article className="gym-promo" id="animal-gym">
      <a
        className="gym-promo__photo"
        href="animal-gym.html"
        style={{ "--img": "url('/images/animal-gym.jpg')" }}
        aria-label="Animal Gym: перейти на сторінку клубу"
      >
        <span className="gym-promo__badge">Фітнес-клуб</span>
        <span className="gym-promo__name">Animal Gym</span>
      </a>

      <div className="gym-promo__bottom">
        <div className="gym-promo__conditions">
          <h3>Умови першого заняття</h3>
          <ul>
            <li>Одне групове заняття на вибір з розкладу (до 60 хвилин).</li>
            <li>Роздягальня, душ і шафка входять у вартість.</li>
            <li>Від 16 років; до 18 років потрібна згода батьків.</li>
            <li>Запис за 2 години до початку, безкоштовне скасування за 12 годин.</li>
          </ul>
          <a className="gym-promo__more" href="animal-gym.html#conditions">
            Усі умови
          </a>
        </div>

        <div className="gym-promo__buy">
          <p className="gym-promo__price">450 грн</p>
          <p className="gym-promo__note">перше заняття</p>
          <a className="btn btn--primary" href="animal-gym.html#schedule">
            Записатися на заняття
          </a>
        </div>
      </div>
    </article>
  );
}

export default GymPromo;
