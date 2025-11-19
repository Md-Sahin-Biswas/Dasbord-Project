
import { MdDashboardCustomize } from "react-icons/md";
import { GiClothes } from "react-icons/gi";
import { IoCartSharp } from "react-icons/io5";

import Menuitem from './menuitem';
import { useEffect, useState } from "react";

const SidebarComponent = ({isSidebarCollapsed}) => {

const [menus, setMenus] = useState([
     
{
            path: "/dashboard",
            icon: <MdDashboardCustomize />,
            menuName: "Dashboard"
        },
        {
            path: "/product",
            icon: <GiClothes />,
            menuName: "Product"
        },
        {
            path: "/cart",
            icon: <IoCartSharp />,
            menuName: "Cart"
        },
]);
      useEffect(()=>{
        
    }, [])

  return <>
          <div style={{
            width: isSidebarCollapsed?"60px":"200px"
        }} className="h-full bg-[#1e293b]">
            
<div className="h-14 flex justify-center items-center">
                <h2 className="text-center text-2xl text-[#1abc9c]"> {isSidebarCollapsed?"A":"Admin Lite"} </h2>
            </div>
              <hr />
                
                <div  className='max-h-[90vh] overflow-auto'>
                  {menus?.map((menuItem,index)=>{
                  
                    return( <  Menuitem key={index} isSidebarCollapsed={isSidebarCollapsed} path={menuItem?.path} Icon={menuItem?.icon} menuName={menuItem?.menuName}/>) 
                })}
              
                </div>
                
         </div>  
  </>
        }

export default SidebarComponent
