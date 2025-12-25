'use client'

import { useSelector } from 'react-redux'

export default function ResultsDisplay() {
  const { data, loading, fetchedAt, apiUrl } = useSelector((state) => state.api)

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <div className="spinner mx-auto mb-4" style={{ width: '48px', height: '48px', border: '4px solid rgba(59, 130, 246, 0.3)', borderTopColor: 'rgb(59, 130, 246)' }} />
        <p className="text-gray-600">Fetching data...</p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-12 text-center">
        <div className="text-6xl mb-4">📊</div>
        <p className="text-gray-600">Enter an API URL above to fetch data</p>
      </div>
    )
  }

  // Check if data is an array (like 52 week high/low data)
  const isArray = Array.isArray(data)

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <div className="mb-6 pb-4 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">API Results</h2>
        <p className="text-sm text-gray-600">
          Fetched from: <span className="font-mono text-xs">{apiUrl}</span>
        </p>
        {fetchedAt && (
          <p className="text-xs text-gray-500 mt-1">
            Last updated: {new Date(fetchedAt).toLocaleString()}
          </p>
        )}
      </div>

      {isArray ? (
        <div className="space-y-4">
          <p className="text-sm text-gray-600 mb-4">
            Found <strong>{data.length}</strong> records
          </p>
          <div className="max-h-[600px] overflow-y-auto space-y-3">
            {data.map((item, index) => (
              <div 
                key={index} 
                className="bg-gray-50 p-4 rounded-lg border border-gray-200 hover:border-blue-400 transition-colors"
              >
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(item).map(([key, value]) => (
                    <div key={key}>
                      <p className="text-xs text-gray-500 uppercase">{key}</p>
                      <p className="text-sm font-medium text-gray-900 mt-1">
                        {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 overflow-auto">
          <pre className="text-sm text-gray-800 whitespace-pre-wrap">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}