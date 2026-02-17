import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/home_page/HomePage'
import SubmitComplainPage from './pages/submit_complain_page/SubmitComplainPage'
import WrongPasswordPage from './pages/wrong_password_page/WrongPasswordPage'
import CompliantPage from './pages/complaint_page/CompliantPage'

function App() {

  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<HomePage></HomePage>}></Route>
          <Route path='/submit_complain' element={<SubmitComplainPage></SubmitComplainPage>}></Route>
          <Route path='/wrong_password' element={<WrongPasswordPage></WrongPasswordPage>}></Route>
          <Route path='/compliant' element={<CompliantPage></CompliantPage>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
