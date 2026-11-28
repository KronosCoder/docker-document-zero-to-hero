import { CircleCheck, CircleX, RotateCcw } from 'lucide-react'
import { useProgress } from '../lib/progress.jsx'
import Whale from './Whale.jsx'

/**
 * quiz: [{ q, choices: [...], answer: index, explain }]
 * คำตอบเก็บใน localStorage ผ่าน ProgressProvider
 */
export default function Quiz({ slug, quiz }) {
  const { answers, setAnswer, resetQuiz } = useProgress()
  const picked = answers(slug)
  if (!quiz.length) return null

  const answered = Object.keys(picked).length
  const correct = quiz.filter((item, i) => picked[i] === item.answer).length
  const finished = answered === quiz.length

  return (
    <section className="quiz" aria-labelledby="quiz-title">
      <div className="quiz-head">
        <h2 id="quiz-title">Checkpoint: ทบทวนกันหน่อย</h2>
        <p>ตอบได้เลยไม่ต้องเกร็ง ผิดก็ดูคำอธิบายแล้วลองใหม่ได้</p>
      </div>

      <ol className="quiz-list">
        {quiz.map((item, i) => {
          const choice = picked[i]
          const done = choice !== undefined
          return (
            <li key={i} className="quiz-item">
              <fieldset>
                <legend className="quiz-q">{item.q}</legend>
                <div className="quiz-choices">
                  {item.choices.map((c, j) => {
                    const state = !done
                      ? ''
                      : j === item.answer
                        ? 'right'
                        : j === choice
                          ? 'wrong'
                          : 'dim'
                    return (
                      <label key={j} className={`choice ${state}`}>
                        <input
                          type="radio"
                          name={`${slug}-q${i}`}
                          checked={choice === j}
                          disabled={done}
                          onChange={() => setAnswer(slug, i, j)}
                        />
                        <span className="choice-letter" aria-hidden>
                          {state === 'right' ? (
                            <CircleCheck size={18} />
                          ) : state === 'wrong' ? (
                            <CircleX size={18} />
                          ) : (
                            'กขคง'[j]
                          )}
                        </span>
                        <span className="choice-text">{c}</span>
                      </label>
                    )
                  })}
                </div>
                {done && (
                  <p className={`quiz-explain ${choice === item.answer ? 'ok' : 'no'}`} role="status">
                    <strong>{choice === item.answer ? 'ถูกต้อง' : 'ยังไม่ใช่'}</strong> {item.explain}
                  </p>
                )}
              </fieldset>
            </li>
          )
        })}
      </ol>

      {finished && (
        <div className="quiz-result">
          <Whale size={52} mood={correct === quiz.length ? 'wink' : 'happy'} spout={correct === quiz.length} />
          <p>
            ได้ <strong>{correct}</strong> จาก {quiz.length} ข้อ{' '}
            {correct === quiz.length ? 'เต็มเลย! พร้อมไปบทต่อไปแล้ว' : 'ดีแล้ว ลองย้อนอ่านส่วนที่พลาดอีกนิดนะ'}
          </p>
          <button type="button" className="btn btn-ghost" onClick={() => resetQuiz(slug)}>
            <RotateCcw size={15} aria-hidden /> ทำใหม่
          </button>
        </div>
      )}
    </section>
  )
}
