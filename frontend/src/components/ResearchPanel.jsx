import { useEffect, useRef, useState } from 'react'
import QueryInput from './QueryInput.jsx'
import ResultCard from './ResultCard.jsx'
import Spinner from './Spinner.jsx'
import { sampleResearchResult } from '../sampleData.js'

export default function ResearchPanel() {
  const [isRunning, setIsRunning] = useState(false)
  const [result, setResult] = useState(null)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  // UI only: a short delay stands in for the agent run
  const runAgent = () => {
    setResult(null)
    setIsRunning(true)
    timer.current = setTimeout(() => {
      setResult(sampleResearchResult)
      setIsRunning(false)
    }, 1500)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold text-brand">Research agent</h1>
      <QueryInput
        placeholder="Research question"
        buttonLabel="Run agent"
        disabled={isRunning}
        onSubmit={runAgent}
      />
      {isRunning && <Spinner label="Running agent... this can take 1-2 minutes" />}
      {result && <ResultCard answer={result.answer} toolsUsed={result.toolsUsed} />}
    </div>
  )
}
