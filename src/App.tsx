import {
  Route,
  Routes,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import IssuesPage from './pages/IssuesPage'
import IssuePage from './pages/IssuePage'
import AuthorsPage from './pages/AuthorsPage'
import AuthorPage from './pages/AuthorPage'
import InterviewsPage from './pages/InterviewsPage'
import PresentationPage from './pages/PresentationPage'


function QuestionsComingSoon() {
  return (
    <main
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        padding: '48px 24px',
        textAlign: 'center',
      }}
    >
      <section
        style={{
          maxWidth: '680px',
        }}
      >
        <h1
          style={{
            margin: '0 0 20px',
            color: 'var(--color-text)',
            fontFamily: 'var(--font-ui)',
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            fontWeight: 500,
          }}
        >
          Дом Сверчка ещё достраивается
        </h1>

        <p
          style={{
            margin: 0,
            color: 'var(--color-text)',
            fontFamily: 'var(--font-main)',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            lineHeight: 1.7,
          }}
        >
          Совсем скоро здесь можно будет
          задавать вопросы Сверчку и
          находить новые интересные ответы.
        </p>

        <p
          style={{
            margin: '14px 0 0',
            color: 'var(--color-accent)',
            fontFamily: 'var(--font-ui)',
            fontSize: '1.2rem',
          }}
        >
          Загляните к нам чуть позже!
        </p>
      </section>
    </main>
  )
}


export default function App() {
  return (
    <Routes>

      {/* =====================
          PRESENTATION

          Intentionally outside
          MainLayout:
          no header / navbar / footer.
          ===================== */}

      <Route
        path="/presentation"
        element={<PresentationPage />}
      />


      {/* =====================
          MAIN WEBSITE
          ===================== */}

      <Route element={<MainLayout />}>

        <Route
          path="/"
          element={<HomePage />}
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />

        <Route
          path="/issues"
          element={<IssuesPage />}
        />

        <Route
          path="/issues/:slug"
          element={<IssuePage />}
        />

        <Route
          path="/authors"
          element={<AuthorsPage />}
        />

        <Route
          path="/authors/:authorId"
          element={<AuthorPage />}
        />

        <Route
          path="/interviews"
          element={<InterviewsPage />}
        />

        <Route
          path="/questions"
          element={<QuestionsComingSoon />}
        />

      </Route>

    </Routes>
  )
}