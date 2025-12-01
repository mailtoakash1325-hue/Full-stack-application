import React from 'react'
import{BrowserRouter,Route,Routes,Link} from 'react-router-dom' 
import Register from './Register'
import Login from './Login'
import Home from './Home'



const Main = () => {
  return (
    <div>
        <BrowserRouter>
        <nav>
            <Link to="/">Register</Link>
            <Link to="/log">Login</Link>
            <Link to="/home">Home</Link>
        </nav>
        <Routes>
            <Route path='/'element={<Register/>}/>
            <Route path='/log'element={<Login/>}/>
            <Route path='/home'element={<Home/>}/>
        </Routes>
        </BrowserRouter>
        
    </div>
  )
}

export default Main
