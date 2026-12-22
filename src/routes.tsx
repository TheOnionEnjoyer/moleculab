import type { ComponentType } from 'react'
import { createBrowserRouter, type LoaderFunctionArgs } from 'react-router'
import { Layout } from '@/components/layout/Layout'
import { loadTopicContent } from '@/data/content'
import { getQuiz } from '@/data/quizzes'
import { getTopic } from '@/data/topics'
import { paths } from '@/lib/paths'
import ErrorPage from '@/pages/ErrorPage'
import HomePage from '@/pages/HomePage'

const page = (load: () => Promise<{ default: ComponentType }>) => async () => ({ Component: (await load()).default })

const notFound = () => new Response(null, { status: 404, statusText: 'Not Found' })

async function topicLoader({ params }: LoaderFunctionArgs) {
  const topic = getTopic(params.slug ?? '')
  const content = topic && (await loadTopicContent(topic.classLevel, topic.slug))
  if (!topic || !content) throw notFound()
  return { topic, content }
}

async function quizLoader({ params }: LoaderFunctionArgs) {
  const quiz = getQuiz(params.quizId ?? '')
  const { questionsByQuiz } = await import('@/data/questions')
  const questions = quiz && questionsByQuiz[quiz.id]
  if (!quiz || !questions) throw notFound()
  return { quiz, questions }
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    // Pusty stan przed pobraniem pierwszej podstrony.
    HydrateFallback: () => null,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          { path: paths.home, element: <HomePage /> },
          { path: paths.topics, lazy: page(() => import('@/pages/TopicsPage')) },
          { path: paths.topic(':slug'), loader: topicLoader, lazy: page(() => import('@/pages/TopicPage')) },
          { path: paths.quizzes, lazy: page(() => import('@/pages/QuizzesPage')) },
          { path: paths.quiz(':quizId'), loader: quizLoader, lazy: page(() => import('@/pages/QuizPage')) },
          { path: paths.about, lazy: page(() => import('@/pages/AboutPage')) },
          { path: paths.privacy, lazy: page(() => import('@/pages/PrivacyPage')) },
          {
            path: '*',
            loader: () => {
              throw notFound()
            },
          },
        ],
      },
    ],
  },
], { basename: import.meta.env.BASE_URL })
