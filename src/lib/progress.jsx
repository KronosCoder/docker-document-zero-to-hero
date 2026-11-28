import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const KEY = 'dzh-progress-v1'
const ProgressContext = createContext(null)

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY))
    return { done: raw?.done ?? [], quiz: raw?.quiz ?? {} }
  } catch {
    return { done: [], quiz: {} }
  }
}

export function ProgressProvider({ children }) {
  const [state, setState] = useState(load)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* ignore */
    }
  }, [state])

  const isDone = useCallback((slug) => state.done.includes(slug), [state.done])

  const setDone = useCallback((slug, value) => {
    setState((s) => {
      const has = s.done.includes(slug)
      if (value && !has) return { ...s, done: [...s.done, slug] }
      if (!value && has) return { ...s, done: s.done.filter((d) => d !== slug) }
      return s
    })
  }, [])

  const answers = useCallback((slug) => state.quiz[slug] ?? {}, [state.quiz])

  const setAnswer = useCallback((slug, index, choice) => {
    setState((s) => ({
      ...s,
      quiz: { ...s.quiz, [slug]: { ...(s.quiz[slug] ?? {}), [index]: choice } },
    }))
  }, [])

  const resetQuiz = useCallback((slug) => {
    setState((s) => {
      const quiz = { ...s.quiz }
      delete quiz[slug]
      return { ...s, quiz }
    })
  }, [])

  const resetAll = useCallback(() => setState({ done: [], quiz: {} }), [])

  return (
    <ProgressContext.Provider
      value={{ done: state.done, isDone, setDone, answers, setAnswer, resetQuiz, resetAll }}
    >
      {children}
    </ProgressContext.Provider>
  )
}

export const useProgress = () => useContext(ProgressContext)
