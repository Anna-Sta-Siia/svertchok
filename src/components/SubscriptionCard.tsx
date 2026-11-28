import {
  useState,
  type SubmitEvent,
} from 'react'

import Button from './ui/Button'

import {
  CONTACT_LIMITS,
  normalizeContactEmail,
  validateEmail,
} from '../utils/contactValidation'

import './SubscriptionCard.css'


type SubscribeResponse = {
  success: boolean
  message: string
}


export default function SubscriptionCard() {
  const [
    email,
    setEmail,
  ] = useState('')

  const [
    error,
    setError,
  ] = useState('')

  const [
    message,
    setMessage,
  ] = useState('')

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false)


async function handleSubmit(
  event: SubmitEvent<HTMLFormElement>,
) {
    event.preventDefault()

    setError('')
    setMessage('')

    const normalizedEmail =
      normalizeContactEmail(
        email,
      )

    const validationError =
      validateEmail(
        normalizedEmail,
      )

    if (validationError) {
      setError(
        validationError,
      )

      return
    }


    try {
      setIsSubmitting(
        true,
      )

      const response =
        await fetch(
          '/api/subscribe.php',
          {
            method:
              'POST',

            headers: {
              'Content-Type':
                'application/json',
            },

            body:
              JSON.stringify({
                email:
                  normalizedEmail,
              }),
          },
        )


      const data =
        await response
          .json() as SubscribeResponse


      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
          'Не удалось оформить подписку',
        )
      }


      setMessage(
        data.message,
      )

      setEmail(
        '',
      )
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : 'Не удалось оформить подписку. Попробуйте ещё раз.',
      )
    } finally {
      setIsSubmitting(
        false,
      )
    }
  }


  return (
    <article id="subscription" className="subscription-card">
      <h2 className="subscription-card__title">
        <span>
          Хотите узнавать
        </span>

        <span>
          новости Сверчка?
        </span>
      </h2>


      <form
        className="subscription-card__form"
        onSubmit={
          handleSubmit
        }
        noValidate
      >
        <label
          htmlFor="subscription-email"
          className="subscription-card__label"
        >
          E-mail
        </label>

        <input
          id="subscription-email"
          className="subscription-card__input"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={
            CONTACT_LIMITS.emailMax
          }
          value={
            email
          }
          disabled={
            isSubmitting
          }
          aria-invalid={
            Boolean(
              error,
            )
          }
          aria-describedby={
            error
              ? 'subscription-email-error'
              : undefined
          }
          placeholder="name@example.com"
          onChange={(
            event,
          ) => {
            setEmail(
              event.target.value,
            )

            if (error) {
              setError(
                '',
              )
            }

            if (message) {
              setMessage(
                '',
              )
            }
          }}
        />


        {error && (
          <p
            id="subscription-email-error"
            className="subscription-card__error"
            role="alert"
          >
            {error}
          </p>
        )}


        <Button
          type="submit"
          variant="primary"
          disabled={
            isSubmitting
          }
        >
          {isSubmitting
            ? 'Подписываем…'
            : 'Подписаться →'}
        </Button>


        {message && (
          <p
            className="subscription-card__success"
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        )}
      </form>
    </article>
  )
}