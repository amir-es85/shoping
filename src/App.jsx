
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/login/Login'
import Products from './pages/product/Products'
import Signup from './pages/signup/Signup'
import ProtectedRoute from './component/ProtectedRoute/ProtectedRoute'
import Nav from './component/navbar/Nav';

function App() {
 

  return (
    <>
    <Nav />
    <Routes>
      <Route path='/' element={<Login />} />
      <Route path='/signin' element={<Signup />} />
      <Route path='/Products' element={
        <ProtectedRoute>
          <Products />
        </ProtectedRoute>
      } />
      
      
    </Routes>
    </>
  )
}

export default App
