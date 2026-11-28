import {
  useState,
} from 'react'

import {
  useParams,
} from 'react-router-dom'

import Showcase from '../components/Showcase'
import IssueCard from '../components/IssueCard'
import IssuesList from '../components/IssuesList'

import IssueContents from '../components/IssueContents'
import IssueContentsOverlay from '../components/IssueContentsOverlay'
import FreeIssueDownloadModal from '../components/FreeIssueDownloadModal'

import Button from '../components/ui/Button'

import {
  publishedIssues,
} from '../assets/data/issues'

import {
  contentItems,
  getIssueLongDescription,
} from '../assets/data/contentItems'

import './IssuePage.css'


// Keep in sync with the free PDF allowlist in download-issue.php.
const availableFreeIssues = new Set(['09-2021'])

export default function IssuePage() {
  const {
    slug,
  } = useParams()


  const [
    isContentsOpen,
    setIsContentsOpen,
  ] = useState(false)

  const [downloadIssueId, setDownloadIssueId] = useState<string | null>(null)


  /* =========================
     SELECTED ISSUE
     ========================= */

  const issue =
    publishedIssues.find(
      (item) =>
        item.slug ===
        slug,
    )


  if (!issue) {
    return (
      <section className="issue-page__not-found">
        <h1>
          Номер не найден
        </h1>
      </section>
    )
  }


  const longDescription =
    getIssueLongDescription(
      issue.id,
    ) ??
    issue.shortDescription


  /* =========================
     CONTENTS
     ========================= */

  const issueContent =
    contentItems
      .filter(
        (item) =>
          item.issueId ===
          issue.id,
      )
      .sort(
        (a, b) =>
          a.order -
          b.order,
      )


  /* =========================
     RECENT ISSUES
     ========================= */

  const recentIssues = [
    ...publishedIssues,
  ]
    .filter(
      (item) =>
        item.id !==
        issue.id,
    )
    .sort(
      (a, b) =>
        b.year -
          a.year ||
        b.month -
          a.month,
    )
    .slice(
      0,
      3,
    )


  /* =========================
     ACCESS
     ========================= */

  const canDownload =
    issue.accessType === 'free' && availableFreeIssues.has(issue.id)


  return (
    <>
      <article className="issue-page">

        <Showcase
          layout="issue"

          secondaryHeading={
            <h2 className="showcase__heading-title">
              Наши номера
            </h2>
          }

          featured={
            <div className="issue-page__current">
              <IssueCard
                issue={
                  issue
                }
                variant="featured"
                density="compact"
                longDescription={
                  longDescription
                }
              />

              <div className="issue-page__actions">
                {issue.accessType === 'paid' && issue.accessUrl && (
                  <Button
                    variant="primary"
                    href={
                      issue.accessUrl
                    }
                    external
                  >
                    Приобрести номер →
                  </Button>
                )}

                {issue.accessType === 'free' && (
                  <Button
                    variant="primary"
                    type="button"
                    disabled={!canDownload}
                    onClick={() => setDownloadIssueId(issue.id)}
                  >
                    {canDownload ? 'Получить номер →' : 'Получить номер (скоро)'}
                  </Button>
                )}

                <Button
                  variant="secondary"
                  onClick={() =>
                    setIsContentsOpen(
                      true,
                    )
                  }
                >
                  Посмотреть содержание →
                </Button>
              </div>
            </div>
          }

          secondary={
            <div
              id="recent-issues"
              className="issue-page__recent"
            >
              <IssuesList
                issues={
                  recentIssues
                }
                variant="recent"
                showAllLink
              />
            </div>
          }
        />
      </article>


      {/* =====================
          CONTENTS OVERLAY
          ===================== */}

      <IssueContentsOverlay
        isOpen={
          isContentsOpen
        }
        onClose={() =>
          setIsContentsOpen(
            false,
          )
        }
        issueMeta={{
          coverImage:
            issue.coverImage,

          month:
            issue.month,

          year:
            issue.year,
        }}
      >
        <IssueContents
          items={
            issueContent
          }
          onNavigate={() =>
            setIsContentsOpen(
              false,
            )
          }
        />
      </IssueContentsOverlay>

      {canDownload && downloadIssueId === issue.id && (
        <FreeIssueDownloadModal
          key={issue.id}
          issue={issue}
          onClose={() => setDownloadIssueId(null)}
        />
      )}
    </>
  )
}
