import React from 'react'
import useTimer from "./hook/useTimerHook.jsx"

const App = () => {
  const seconds = useTimer()
  return (
    <div>
      <h1>Time : {seconds} second</h1>
    </div>
  )
}

export default App