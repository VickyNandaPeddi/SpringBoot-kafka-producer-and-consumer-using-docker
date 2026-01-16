import { useState } from 'react'
import Producer from './components/Producer'
import Consumer from './components/Consumer'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
        Kafka Event System
      </h1>

      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
        <Producer />
        <Consumer />
      </div>
    </div>
  )
}

export default App
