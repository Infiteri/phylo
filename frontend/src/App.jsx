import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import AccountPage from './pages/AccountPage'
import "./App.css"
import WritingPage from './pages/WritingPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/writing" element={<WritingPage />} />
      <Route path="/account" element={<AccountPage />} />
    </Routes>
  )
}