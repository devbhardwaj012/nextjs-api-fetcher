'use client'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchApiData, clearData } from '@/store/slices/apiSlice'

export default function ApiForm() {
  const [inputUrl, setInputUrl] = useState('')
  const dispatch = useDispatch()
  const { loading, error } = useSelector((state) => state.api)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputUrl.trim()) {
      dispatch(fetchApiData(inputUrl.trim()))
    }
  }

  const handleClear = () => {
    setInputUrl('')
    dispatch(clearData())
  }

  const handleExampleClick = () => {
    const exampleUrl = 'https://stock.indianapi.in/fetch_52_week_high_low_data'
    setInputUrl(exampleUrl)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
      <div className="mb-6">
        <label 
          htmlFor="apiUrl" 
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          API Endpoint URL
        </label>
        <div className="flex gap-2">
          <input
            id="apiUrl"
            type="text"
            value={inputUrl}
            onChange={(e) => setInputUrl(e.target.value)}
            placeholder="https://api.example.com/endpoint"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            disabled={loading}
          />
          <button
            onClick={handleSubmit}
            disabled={loading || !inputUrl.trim()}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? (
              <div className="spinner" />
            ) : (
              'Fetch'
            )}
          </button>
          <button
            onClick={handleClear}
            disabled={loading}
            className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-4">
        <p className="text-sm text-gray-700 mb-2">
          <strong>API Key Header:</strong> X-Api-Key (automatically added)
        </p>
        <p className="text-sm text-gray-600 mb-3">
          The API key is automatically included in the request headers.
        </p>
        <button
          onClick={handleExampleClick}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          📋 Use Example: 52 Week High/Low Data
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800 font-medium">Error:</p>
          <p className="text-red-700 text-sm mt-1">{error}</p>
        </div>
      )}
    </div>
  )
}