import React from 'react'
import QuizCard from './QuizCard'
import Button from 'react-bootstrap/Button'

function QuizMainPage() {
  return (
    <div className="container position-relative vh-100">
      <Button variant="primary" className="position-absolute top-0 end-0 m-3">
        Next
      </Button>

      <div className="d-flex justify-content-center align-items-center h-100">
        <QuizCard />
      </div>

      <Button variant="success" className="position-absolute bottom-0 end-0 m-3">
        Submit
      </Button>
    </div>
  )
}

export default QuizMainPage