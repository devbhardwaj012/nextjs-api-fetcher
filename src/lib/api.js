export const API_KEY = 'sk-live-ljRTWQ5omKdHxl0Zamjx1gC6S9EptwuorsfConPu'

export async function fetchWithHeaders(url) {
  try {
    const response = await fetch(url, {
      headers: {
        'X-Api-Key': API_KEY,
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API fetch error:', error)
    throw error
  }
}

export function validateUrl(url) {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}