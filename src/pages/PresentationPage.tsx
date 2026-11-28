import { useState } from 'react'

import Button from '../components/ui/Button'

import logoSvertchok from '../assets/images/logo-svertchok.png'
import titleSvertchok from '../assets/images/title-svertchok.png'

import './PresentationPage.css'

const STEPS = [0, 1, 2] as const
type PresentationStep = (typeof STEPS)[number]
const TOTAL_STEPS = STEPS.length

const websiteCards = [
  {
    title: 'Наши номера',
    text: 'Здесь вы найдёте не только свежие выпуски, но и номера из архива «Сверчка».',
  },
  {
    title: 'Авторы и беседы',
    text: 'Познакомьтесь с теми, кто создаёт наши номера, а в разделе «Беседы Сверчка» узнайте больше об их творчестве и взгляде на мир.',
  },
  {
    title: 'Сверчок всегда на связи',
    text: 'Хотите поделиться впечатлениями, мыслями или предложениями? Сверчок всегда открыт для общения и новых идей.',
  },
  {
    title: 'Что же внутри номера?',
    text: 'Стихотворения, рассказы, творческие задания, загадки, игры и многое другое!',
  },
]

export default function PresentationPage() {
  const [step, setStep] = useState<PresentationStep>(0)

  function goNext() {
    setStep(current => Math.min(current + 1, TOTAL_STEPS - 1) as PresentationStep)
  }

  function goBack() {
    setStep(current => Math.max(current - 1, 0) as PresentationStep)
  }

  return (
    <main className="presentation-page">
      <div key={step} className="presentation-page__scene">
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
                Литературный альманах для детей и родителей
              </p>

              <img
                src={titleSvertchok}
                alt="Сверчок"
                className="presentation-page__logo"
              />

              <h1 className="presentation-page__title">
                Добро пожаловать в гости к Сверчку!
              </h1>

              <p className="presentation-page__lead">
                У нашего литературного альманаха появился свой дом в интернете.
              </p>

              <p className="presentation-page__text">
                Заглянем внутрь и посмотрим, что здесь живёт?
              </p>

              <div className="presentation-page__single-action">
                <Button variant="primary" size="large" onClick={goNext}>
                  Заглянуть внутрь →
                </Button>
              </div>

              <Button variant="tertiary" href="/" external className="presentation-page__domain">
                svertchok.fr
              </Button>
            </div>
          </section>
        )}

        {step === 1 && (
          <section className="presentation-page__content">
            <header className="presentation-page__header">
              <h1 className="presentation-page__title">
                Что же можно делать у Сверчка?
              </h1>
            </header>

            <div className="presentation-page__cards">
              {websiteCards.map(card => (
                <article key={card.title} className="presentation-page__card">
                  <h2>{card.title}</h2>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>

            <div className="presentation-page__actions">
              <Button variant="secondary" size="medium" onClick={goBack}>
                ← Назад
              </Button>
              <Button variant="primary" size="medium" onClick={goNext}>
                А теперь — к игре →
              </Button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="presentation-page__content presentation-page__game-intro">
            <header className="presentation-page__header">
              <h1 className="presentation-page__title">
                Давайте поиграем!
              </h1>
            </header>

            <div className="presentation-page__actions">
              <Button variant="secondary" size="medium" onClick={goBack}>
                ← Назад
              </Button>
              <Button variant="tertiary" href="/" external className="presentation-page__domain">
                svertchok.fr
              </Button>
            </div>
          </section>
        )}
      </div>

      <div
        className="presentation-page__progress"
        aria-label={`Шаг ${step + 1} из ${TOTAL_STEPS}`}
      >
        {STEPS.map(item => (
          <button
            key={item}
            type="button"
            className={item === step
              ? 'presentation-page__dot presentation-page__dot--active'
              : 'presentation-page__dot'}
            aria-label={`Перейти к шагу ${item + 1}`}
            aria-current={item === step ? 'step' : undefined}
            onClick={() => setStep(item)}
          />
        ))}
      </div>
    </main>
  )
}
