import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import "../styles/sidebar.scss";

import {
  FiHome,
  FiShoppingBag,
  FiTag,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";


export default function Sidebar() {


  const [collapsed, setCollapsed] = useState(true);



  const menuItems = [

    {
      path:"/",
      label:"Home",
      icon:<FiHome />
    },

    {
      path:"/shop",
      label:"Shop",
      icon:<FiShoppingBag />
    },

    {
      path:"/deals",
      label:"Deals",
      icon:<FiTag />
    },

    {
      path:"/wishlist",
      label:"Wishlist",
      icon:<FiHeart />
    },

    {
      path:"/cart",
      label:"Cart",
      icon:<FiShoppingCart />
    },

    {
      path:"/account",
      label:"Account",
      icon:<FiUser />
    }

  ];



  return (

    <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>


      <button
        className="sidebar-toggle"
        onClick={()=>setCollapsed(!collapsed)}
      >

        {
          collapsed
          ?
          <FiChevronRight />
          :
          <FiChevronLeft />
        }

      </button>




      <ul className="sidebar-menu">


        {
          menuItems.map(item=>(

            <li key={item.path}>


              <NavLink

                to={item.path}

                className={({isActive}) =>
                  isActive ? "active" : ""
                }

              >

                {item.icon}


                <span>
                  {item.label}
                </span>


              </NavLink>


            </li>


          ))
        }


      </ul>


    </aside>

  );

}