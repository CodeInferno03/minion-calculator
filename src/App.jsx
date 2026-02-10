import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MinionTable from './components/MinionTable'
import { ThemeProvider } from '@mui/material/styles'
import theme from './ui/theme'
import CssBaseline from '@mui/material/CssBaseline'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MinionTable />
    </ThemeProvider>
  )
}

export default App
