import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MinionTable from './components/MinionTable'
import { ThemeProvider } from '@mui/material/styles'
import theme from './ui/theme'
import CssBaseline from '@mui/material/CssBaseline'
import TitleBar from './components/TitleBar'
import MinionContextProvider from './context/MinionContextProvider'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MinionContextProvider>
        {/* <TitleBar /> */}
        <MinionTable />
      </MinionContextProvider>
    </ThemeProvider>
  )
}

export default App
