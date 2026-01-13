import React, { useState } from 'react'
import './quiz.css'
import { data } from '../../assets/data';

const Quiz = () => {
    const [index,setIndex] = useState(0);
    const [lock,setLock] = useState(false);
    const [selectedAnswers,setSelectedAnswers] = useState(Array(data.length).fill(null));
    const [showResult,setShowResult] = useState(false);

    const question = data[index];

    const checkAns = (ans) =>{
        if (lock) return; // prevent multiple clicks
        setSelectedAnswers(prev => {
            const copy = [...prev];
            copy[index] = ans;
            return copy;
        });
        setLock(true);
    }

    const nextQuestion = () => {
        if (index < data.length - 1) {
            setIndex(prev => prev + 1);
            setLock(false);
        } else {
            // submit and show results
            setShowResult(true);
        }
    }

    const restart = () => {
        setIndex(0);
        setLock(false);
        setSelectedAnswers(Array(data.length).fill(null));
        setShowResult(false);
    }

    const getOptionText = (q,opt) => {
        if(opt===1) return q.option1;
        if(opt===2) return q.option2;
        if(opt===3) return q.option3;
        return q.option4;
    }

    const score = selectedAnswers.reduce((acc, sel, i) => sel === data[i].ans ? acc + 1 : acc, 0);

    if (showResult) {
        return (
            <div className='container'>
                <h1>Quiz Results</h1>
                <hr />
                <h2>Your score: {score} / {data.length}</h2>
                <div className="results">
                    {data.map((q, i) => (
                        <div key={i} className='result-item'>
                            <h3>{i+1}. {q.question}</h3>
                            <ul>
                                <li className={q.ans === 1 ? 'correct' : (selectedAnswers[i] === 1 ? 'wrong selected' : '')}>{q.option1}{q.ans === 1 && <span className='answer-label'> — Correct</span>}</li>
                                <li className={q.ans === 2 ? 'correct' : (selectedAnswers[i] === 2 ? 'wrong selected' : '')}>{q.option2}{q.ans === 2 && <span className='answer-label'> — Correct</span>}</li>
                                <li className={q.ans === 3 ? 'correct' : (selectedAnswers[i] === 3 ? 'wrong selected' : '')}>{q.option3}{q.ans === 3 && <span className='answer-label'> — Correct</span>}</li>
                                <li className={q.ans === 4 ? 'correct' : (selectedAnswers[i] === 4 ? 'wrong selected' : '')}>{q.option4}{q.ans === 4 && <span className='answer-label'> — Correct</span>}</li>
                            </ul>
                            <div className='your-answer'>Your answer: {selectedAnswers[i] ? getOptionText(q, selectedAnswers[i]) : 'Not answered'}</div>
                        </div>
                    ))}
                </div>
                <button onClick={restart}>Restart</button>
            </div>
        )
    }

  return (
    <div className='container'>
        <h1>Quiz App</h1>
        <hr />
        <h2>{index+1}. {question.question}</h2>
        <ul>
            <li className={(selectedAnswers[index] === 1 ? (question.ans ===1 ? 'correct selected' : 'wrong selected') : '')} onClick={()=>checkAns(1)}>{question.option1}</li>
            <li className={(selectedAnswers[index] === 2 ? (question.ans ===2 ? 'correct selected' : 'wrong selected') : '')} onClick={()=>checkAns(2)}>{question.option2}</li>
            <li className={(selectedAnswers[index] === 3 ? (question.ans ===3 ? 'correct selected' : 'wrong selected') : '')} onClick={()=>checkAns(3)}>{question.option3}</li>
            <li className={(selectedAnswers[index] === 4 ? (question.ans ===4 ? 'correct selected' : 'wrong selected') : '')} onClick={()=>checkAns(4)}>{question.option4}</li>
        </ul>
        <button onClick={nextQuestion}>{index < data.length -1 ? 'Next' : 'Submit'}</button>
        <div className="index">{index+1} of {data.length} Questions</div>

    </div>
  )
}

export default Quiz