'use client'

import ApiForm from '@/components/ApiForm'
import ResultsDisplay from '@/components/ResultsDisplay'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            API Fetcher
          </h1>
          <p className="text-gray-600">
            Enter an API endpoint to fetch and display data
          </p>
        </div>
        
        <ApiForm />
        <ResultsDisplay />
      </div>
    </main>
  )
}