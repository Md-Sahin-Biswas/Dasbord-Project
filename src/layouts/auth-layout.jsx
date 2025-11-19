
import { Route, Routes } from 'react-router-dom'
import Loginpage from '../pagess/Loginpage'
import RegisterPage from '../pagess/Registerpage';

const AuthLayout = () => {
  return (
    <div>
      <Routes>
          <Route path='login' element={<Loginpage/>} />
          <Route path='register' element={<RegisterPage/>}/>
      </Routes>
    </div>
  )
}

export default AuthLayout;
