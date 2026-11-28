import {
  useState,
} from 'react'

import Button from '../components/ui/Button'

import logoSvertchok from '../assets/images/logo-svertchok.png'
import titleSvertchok from '../assets/images/title-svertchok.png'

import './PresentationPage.css'


type PresentationStep =
  | 0
  | 1
  | 2
  | 3


const TOTAL_STEPS =
  4


export default function PresentationPage() {
  const [
    step,
    setStep,
  ] = useState<PresentationStep>(
    0,
  )


  function goNext() {
    setStep(
      current =>
        Math.min(
          current + 1,
          TOTAL_STEPS - 1,
        ) as PresentationStep,
    )
  }


  function goBack() {
    setStep(
      current =>
        Math.max(
          current - 1,
          0,
        ) as PresentationStep,
    )
  }


  return (
    <main className="presentation-page">

      <div
        key={step}
        className="presentation-page__scene"
      >

        {/* =====================
            STEP 1 — WELCOME
            ===================== */}

        {step === 0 && (
          <section className="presentation-page__welcome">

            <div className="presentation-page__welcome-visual">
              <img
                src={logoSvertchok}
                alt=""
                aria-hidden="true"
                className="presentation-page__mascot"
              />
            </div>


            <div className="presentation-page__welcome-content">

              <p className="presentation-page__eyebrow">
                литературный альманах
                для детей и родителей
              </p>

              <img
                src={titleSvertchok}
                alt="Сверчок"
                className="presentation-page__logo"
              />

              <h1 className="presentation-page__title">
                Добро пожаловать
                в гости к Сверчку!
              </h1>

              <p className="presentation-page__lead">
                У нашего литературного
                альманаха появился
                свой дом в интернете.
              </p>

              <p className="presentation-page__text">
                Заглянем внутрь
                и посмотрим,
                что здесь живёт?
              </p>

              <div className="presentation-page__single-action">
                <Button
                  variant="primary"
                  size="large"
                  onClick={goNext}
                >
                  Заглянуть внутрь →
                </Button>
              </div>

              <p className="presentation-page__domain">
                svertchok.fr
              </p>

            </div>

          </section>
        )}


        {/* =====================
            STEP 2 — WEBSITE
            ===================== */}

        {step === 1 && (
          <section className="presentation-page__content">

            <header className="presentation-page__header">
              <p className="presentation-page__step-label">
                Наш новый дом
              </p>

              <h1 className="presentation-page__title">
                Что можно делать
                у Сверчка?
              </h1>

              <p className="presentation-page__lead">
                Здесь можно не только читать —
                можно знакомиться, спрашивать
                и оставаться с нами.
              </p>
            </header>


            <div className="presentation-page__cards">

              <article className="presentation-page__card">
                <span
                  className="presentation-page__card-number"
                  aria-hidden="true"
                >
                  01
                </span>

                <h2>
                  Наши номера
                </h2>

                <p>
                  Посмотреть выпуски,
                  заглянуть в их содержание
                  и приобрести понравившийся номер.
                </p>
              </article>


              <article className="presentation-page__card">
                <span
                  className="presentation-page__card-number"
                  aria-hidden="true"
                >
                  02
                </span>

                <h2>
                  Авторы и беседы
                </h2>

                <p>
                  Познакомиться с теми,
                  кто создаёт «Сверчок»,
                  и узнать некоторых
                  из них поближе.
                </p>
              </article>


              <article className="presentation-page__card">
                <span
                  className="presentation-page__card-number"
                  aria-hidden="true"
                >
                  03
                </span>

                <h2>
                  Вопросы Сверчку
                </h2>

                <p>
                  Задать свой вопрос
                  и посмотреть,
                  о чём спрашивают
                  другие читатели.
                </p>
              </article>


              <article className="presentation-page__card">
                <span
                  className="presentation-page__card-number"
                  aria-hidden="true"
                >
                  04
                </span>

                <h2>
                  Оставаться на связи
                </h2>

                <p>
                  Подписаться на новости
                  и узнавать о выпусках,
                  встречах и новых проектах.
                </p>
              </article>

            </div>


            <div className="presentation-page__actions">

              <Button
                variant="secondary"
                size="medium"
                onClick={goBack}
              >
                ← Назад
              </Button>

              <Button
                variant="primary"
                size="medium"
                onClick={goNext}
              >
                Заглянем в альманах →
              </Button>

            </div>

          </section>
        )}


        {/* =====================
            STEP 3 — ALMANAC
            ===================== */}

        {step === 2 && (
          <section className="presentation-page__content">

            <header className="presentation-page__header">
              <p className="presentation-page__step-label">
                Открываем номер
              </p>

              <h1 className="presentation-page__title">
                А что живёт внутри
                самого «Сверчка»?
              </h1>

              <p className="presentation-page__lead">
                Каждый выпуск —
                это маленький мир,
                в котором можно читать,
                узнавать новое,
                придумывать и играть.
              </p>
            </header>


            <div className="presentation-page__sections">

              <span>
                Поэтические строчки
              </span>

              <span>
                Прозаические строчки
              </span>

              <span>
                Беседы
              </span>

              <span>
                Творческие страницы
              </span>

              <span className="presentation-page__section--game">
                Игротека
              </span>

            </div>


            <div className="presentation-page__transition">
              <p>
                И вот мы добрались
                до Игротеки…
              </p>

              <strong>
                А что, если теперь
                не просто посмотреть на игру,
                а сыграть самим?
              </strong>
            </div>


            <div className="presentation-page__actions">

              <Button
                variant="secondary"
                size="medium"
                onClick={goBack}
              >
                ← Назад
              </Button>

              <Button
                variant="primary"
                size="medium"
                onClick={goNext}
              >
                Давайте играть →
              </Button>

            </div>

          </section>
        )}


        {/* =====================
            STEP 4 — GAME
            ===================== */}

        {step === 3 && (
          <section className="presentation-page__content">

            <header className="presentation-page__header">
              <p className="presentation-page__step-label">
                Игротека
              </p>

              <h1 className="presentation-page__title">
                Создадим героя вместе?
              </h1>

              <p className="presentation-page__lead">
                Сейчас каждая команда
                придумает персонажа,
                которого ещё никогда
                не существовало.
              </p>
            </header>


            <ol className="presentation-page__game-steps">

              <li>
                <span className="presentation-page__game-number">
                  1
                </span>

                <div>
                  <strong>
                    Соберите героя
                  </strong>

                  <span>
                    Из разных частей
                    составьте своего
                    необычного персонажа.
                  </span>
                </div>
              </li>


              <li>
                <span className="presentation-page__game-number">
                  2
                </span>

                <div>
                  <strong>
                    Дайте ему имя
                  </strong>

                  <span>
                    Как его зовут?
                  </span>
                </div>
              </li>


              <li>
                <span className="presentation-page__game-number">
                  3
                </span>

                <div>
                  <strong>
                    Придумайте его мир
                  </strong>

                  <span>
                    Где он живёт?
                    Что это за место?
                  </span>
                </div>
              </li>


              <li>
                <span className="presentation-page__game-number">
                  4
                </span>

                <div>
                  <strong>
                    Придумайте характер
                    и способность
                  </strong>

                  <span>
                    Что он любит?
                    Чего боится?
                    Что умеет такого,
                    чего не умеют другие?
                  </span>
                </div>
              </li>


              <li>
                <span className="presentation-page__game-number">
                  5
                </span>

                <div>
                  <strong>
                    Начните историю
                  </strong>

                  <span>
                    Что однажды
                    с ним произошло?
                  </span>
                </div>
              </li>

            </ol>


            <div className="presentation-page__final">
              <p>
                Сегодня мы не просто играем —
                мы вместе создаём героя
                и начало новой истории.
              </p>

              <strong>
                А кто знает —
                может быть, один
                из сегодняшних героев
                однажды появится
                на страницах «Сверчка».
              </strong>
            </div>


            <div className="presentation-page__actions">
              <Button
                variant="secondary"
                size="medium"
                onClick={goBack}
              >
                ← Назад
              </Button>

              <span className="presentation-page__ready">
                Начинаем!
              </span>
            </div>

          </section>
        )}

      </div>


      {/* =====================
          PROGRESS
          ===================== */}

      <div
        className="presentation-page__progress"
        aria-label={`Шаг ${step + 1} из ${TOTAL_STEPS}`}
      >
        {[0, 1, 2, 3].map(
          item => (
            <button
              key={item}
              type="button"
              className={
                item === step
                  ? 'presentation-page__dot presentation-page__dot--active'
                  : 'presentation-page__dot'
              }
              aria-label={`Перейти к шагу ${item + 1}`}
              aria-current={
                item === step
                  ? 'step'
                  : undefined
              }
              onClick={() =>
                setStep(
                  item as PresentationStep,
                )
              }
            />
          ),
        )}
      </div>

    </main>
  )
}
