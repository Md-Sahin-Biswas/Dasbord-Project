
import SidebarComponent from '../compents/SidebarComponent'
import Hedercomponent from '../compents/Hedercomponent/Hedercomponent';
import DashboardPage from '../pagess/DashboardPage';
import { Navigate, Route,Routes } from 'react-router-dom';
import ProductPage from '../pagess/ProductPage';
import CartPage from '../pagess/CartPage';
 import { useEffect, useState } from "react";

const Mainlayout = () => {

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    useEffect(()=>{
        console.log(isSidebarCollapsed)
    }, [isSidebarCollapsed])
  return (
    <div className='w-full h-screen  flex'>
{/* { here started our sidebar} */}
     
     <SidebarComponent  isSidebarCollapsed={isSidebarCollapsed}/>
      

      {/* here started our right panel */}
        <div className='w-full h-full'>
            <Hedercomponent isSidebarCollapsed={isSidebarCollapsed} setIsSidebarCollapsed={setIsSidebarCollapsed}/>
        

       <div className="p-2 bg-[#c8d6e5]">
          
          <Routes>
             <Route path='' element={<Navigate to='dashboard'/> }/>
             <Route path='/dashboard' element={<DashboardPage/>}/>
              <Route path='/product' element={<ProductPage/>}/>
              <Route path='/cart' element={<CartPage/>}/>
          </Routes>
       </div>

          </div>           
    </div>
  )
}

export default Mainlayout
