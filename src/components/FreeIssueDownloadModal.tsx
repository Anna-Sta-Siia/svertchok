import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Issue } from '../assets/data/issues'
import Button from './ui/Button'
import './FreeIssueDownloadModal.css'

type FreeIssueDownloadModalProps = {
  issue: Issue
  onClose: () => void
}

export default function FreeIssueDownloadModal({
  issue,
  onClose,
}: FreeIssueDownloadModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const requestRef = useRef<AbortController | null>(null)
  const objectUrlRef = useRef<string | null>(null)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [downloadUrl, setDownloadUrl] = useState('')
  const filename = `Svertchok-${issue.id}.pdf`

  useEffect(() => {
    const dialog = dialogRef.current
    const previousFocus = document.activeElement
    dialog?.showModal()

    return () => {
      requestRef.current?.abort()
      requestRef.current = null
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current)
        objectUrlRef.current = null
      }
      if (dialog?.open) dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus()
      }
    }
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (requestRef.current || objectUrlRef.current) return

    const controller = new AbortController()
    requestRef.current = controller
    setError('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/download-issue.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          issueId: issue.id,
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
        }),
        signal: controller.signal,
      })

      const contentType = response.headers.get('Content-Type') ?? ''
      if (!response.ok) {
        let message = 'Не удалось получить номер, попробуйте ещё раз'
        if (contentType.includes('application/json')) {
          const data: unknown = await response.json().catch(() => null)
          if (data && typeof data === 'object' && 'message' in data &&
              typeof data.message === 'string') {
            message = data.message
          }
        }
        throw new Error(message)
      }
      if (!contentType.toLowerCase().startsWith('application/pdf')) {
        throw new Error('Сервер не вернул PDF-файл')
      }

      const blob = await response.blob()
      if (controller.signal.aborted) return
      if (blob.size < 5 || await blob.slice(0, 5).text() !== '%PDF-') {
        throw new Error('Не удалось прочитать PDF-файл')
      }
      if (controller.signal.aborted) return

      const url = URL.createObjectURL(blob)
      objectUrlRef.current = url
      setDownloadUrl(url)

      // Also keep an explicit link in the dialog in case automatic saving is blocked.
      const link = document.createElement('a')
      link.href = url
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch (requestError) {
      if (!controller.signal.aborted) {
        setError(requestError instanceof Error && requestError.name !== 'TypeError'
          ? requestError.message
          : 'Не удалось загрузить номер, проверьте соединение и попробуйте ещё раз')
      }
    } finally {
      if (requestRef.current === controller) {
        requestRef.current = null
        if (!controller.signal.aborted) setIsSubmitting(false)
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="free-issue-download"
      aria-labelledby="free-issue-download-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <button
        type="button"
        className="free-issue-download__close"
        aria-label="Закрыть окно"
        onClick={onClose}
      >×</button>
      <h2 id="free-issue-download-title" className="free-issue-download__title">
        Получить номер
      </h2>
      <p className="free-issue-download__issue">{issue.monthLabel} · {issue.year}</p>

      {downloadUrl ? (
        <div className="free-issue-download__success">
          <p role="status">Номер готов к скачиванию</p>
          <a className="button button--primary button--medium" href={downloadUrl} download={filename}>
            Скачать PDF ещё раз ↓
          </a>
          <Button variant="secondary" onClick={onClose}>Закрыть</Button>
        </div>
      ) : (
        <form className="free-issue-download__form" onSubmit={handleSubmit} aria-busy={isSubmitting}>
          <p className="free-issue-download__intro">
            Получите бесплатный выпуск нашего литературного альманаха
          </p>
          <label htmlFor="free-issue-first-name">Имя</label>
          <input id="free-issue-first-name" autoComplete="given-name" maxLength={150}
            value={firstName} disabled={isSubmitting} onChange={(event) => setFirstName(event.target.value)} />
          <label htmlFor="free-issue-last-name">Фамилия</label>
          <input id="free-issue-last-name" autoComplete="family-name" maxLength={150}
            value={lastName} disabled={isSubmitting} onChange={(event) => setLastName(event.target.value)} />
          <label htmlFor="free-issue-email">E-mail</label>
          <input id="free-issue-email" type="email" autoComplete="email" inputMode="email" maxLength={255}
            placeholder="name@example.com" value={email} disabled={isSubmitting} onChange={(event) => setEmail(event.target.value)} />
          <p className="free-issue-download__notice">
            Все поля необязательны. Указанные данные и сведения о запросе сохраняются для учёта получения номеров. Рассылка автоматически не подключается. Если вы ребёнок, оставьте поля пустыми или попросите взрослого заполнить их
          </p>
          {error && <p className="free-issue-download__error" role="alert">{error}</p>}
          <Button type="submit" variant="primary" disabled={isSubmitting}>
            {isSubmitting ? 'Загрузка номера…' : 'Скачать бесплатно →'}
          </Button>
          {isSubmitting && <p className="free-issue-download__progress" role="status">PDF может загружаться некоторое время</p>}
        </form>
      )}
    </dialog>
  )
}
