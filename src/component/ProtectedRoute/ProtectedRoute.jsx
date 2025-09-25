
import { Navigate } from 'react-router-dom'

function ProtectedRoute({children}) {
     const islogin = !!localStorage.getItem('jwt')
     if(!islogin)return <Navigate to='/' replace/>
     return children
  
}

export default ProtectedRoute