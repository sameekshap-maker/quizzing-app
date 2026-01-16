import React from 'react'
import QuizList from '../components/QuizList.jsx'

function Homepage() {
  return (
    <div className='container'>
        <div className='row'>
            <div className='col text-center mt-5'>
                <h1>Welcome to the Quiz App</h1>
                <p>Your gateway to fun and engaging quizzes!</p>
            </div>
            <QuizList/>
        </div>
    </div>
  )
}

export default Homepage