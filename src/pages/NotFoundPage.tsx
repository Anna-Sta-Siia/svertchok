import Button from '../components/ui/Button'

import logoSvertchok from '../assets/images/logo-svertchok.png'

import './NotFoundPage.css'


export default function NotFoundPage() {
  return (
    <section className="not-found-page">

      <div className="not-found-page__card">

        <div
          className="not-found-page__visual"
          aria-hidden="true"
        >
          <span className="not-found-page__code">
            404
          </span>

          <img
            src={logoSvertchok}
            alt=""
            className="not-found-page__mascot"
          />
        </div>


        <div className="not-found-page__content">

          <p className="not-found-page__eyebrow">
            Кажется, Сверчок немного заблудился
          </p>

          <h1 className="not-found-page__title">
            Такой страницы
            в нашем доме пока нет
          </h1>

          <p className="not-found-page__text">
            Возможно, она переехала,
            спряталась между страницами
            альманаха или ещё только
            готовится появиться.
          </p>


          <div className="not-found-page__actions">
            <Button
              variant="primary"
              to="/"
            >
              Вернуться домой →
            </Button>

            <Button
              variant="secondary"
              to="/issues"
            >
              Посмотреть номера
            </Button>
          </div>

        </div>

      </div>

    </section>
  )
}