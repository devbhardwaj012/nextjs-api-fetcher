import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const API_KEY = process.env.NEXT_PUBLIC_API_KEY

// Async thunk for fetching API data
export const fetchApiData = createAsyncThunk(
  'api/fetchData',
  async (apiUrl, { rejectWithValue }) => {
    try {
      const response = await fetch(apiUrl, {
        headers: {
          'X-Api-Key': API_KEY,
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()
      return { data, url: apiUrl }
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

const apiSlice = createSlice({
  name: 'api',
  initialState: {
    data: null,
    loading: false,
    error: null,
    apiUrl: '',
    fetchedAt: null,
  },
  reducers: {
    clearData: (state) => {
      state.data = null
      state.error = null
      state.fetchedAt = null
    },
    setApiUrl: (state, action) => {
      state.apiUrl = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchApiData.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchApiData.fulfilled, (state, action) => {
        state.loading = false
        state.data = action.payload.data
        state.apiUrl = action.payload.url
        state.fetchedAt = new Date().toISOString()
        state.error = null
      })
      .addCase(fetchApiData.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.data = null
      })
  },
})

export const { clearData, setApiUrl } = apiSlice.actions
export default apiSlice.reducer