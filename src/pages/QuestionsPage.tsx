import Button from '../components/ui/Button'

import logoSvertchok from '../assets/images/logo-svertchok.png'

import './QuestionsPage.css'


export default function QuestionsPage() {
  return (
    <section className="questions-page">

      <div className="questions-page__coming-soon">

        <img
          src={logoSvertchok}
          alt=""
          aria-hidden="true"
          className="questions-page__coming-soon-mascot"
        />


        <p className="questions-page__coming-soon-eyebrow">
          Здесь скоро станет очень интересно
        </p>

        <h1 className="questions-page__coming-soon-title">
          Дом Сверчка ещё достраивается
        </h1>

        <p className="questions-page__coming-soon-text">
          Совсем скоро здесь можно будет
          задавать вопросы Сверчку и читать ответы.
        </p>

        <p className="questions-page__coming-soon-note">
          А пока Сверчку уже можно написать.
          Он обязательно передаст письмо редакции.
        </p>


        <div className="questions-page__coming-soon-actions">
          <Button
            variant="primary"
            to="#contact"
          >
            Написать Сверчку →
          </Button>

          <Button
            variant="secondary"
            to="/"
          >
            На главную
          </Button>
        </div>

      </div>

    </section>
  )
}