import { useState, useCallback } from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import { PackageForm } from './components/PackageForm'
import { ResultsTable } from './components/ResultsTable'
import type { DisplayUnit, SortResult } from './types'

function App() {
  const [results, setResults] = useState<SortResult[]>([])
  const [displayUnit, setDisplayUnit] = useState<DisplayUnit>('metric')
  const [toast, setToast] = useState<{ open: boolean; message: string }>({
    open: false,
    message: '',
  })

  const handleSuccess = useCallback((result: SortResult) => {
    setResults((prev) => [result, ...prev])
  }, [])

  const handleError = useCallback((message: string) => {
    setToast({ open: true, message })
  }, [])

  const handleCloseToast = useCallback(() => {
    setToast((prev) => ({ ...prev, open: false }))
  }, [])

  const handleClearTable = useCallback(() => {
    setResults([])
  }, [])

  return (
    <Box sx={{ p: 2, maxWidth: 800, mx: 'auto' }}>
      <Typography variant="h4" component="h1" sx={{ mt: 0, mb: 2 }}>
        Package Sort
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <PackageForm
          displayUnit={displayUnit}
          onDisplayUnitChange={setDisplayUnit}
          onSuccess={handleSuccess}
          onError={handleError}
        />
        <ResultsTable
          results={results}
          displayUnit={displayUnit}
          onClear={handleClearTable}
        />
      </Box>
      <Snackbar
        open={toast.open}
        autoHideDuration={6000}
        onClose={handleCloseToast}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseToast} severity="error" variant="filled">
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  )
}

export default App
