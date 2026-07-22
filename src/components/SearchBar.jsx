import React, { useContext } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { SearchContext } from "../context/SearchContext";

import "../styles/contentArea.scss";


export default function SearchBar() {


  const {
    searchTerm,
    setSearchTerm
  } = useContext(SearchContext);



  const navigate = useNavigate();




  return (


    <div className="search-bar">


      <FiSearch />



      <input

        type="text"

        placeholder="Search products..."

        value={searchTerm}


        onChange={(e)=>{


          const value = e.target.value;


          setSearchTerm(value);



          // Move user to shop when searching

          if(window.location.pathname !== "/shop"){

            navigate("/shop");

          }


        }}


      />


    </div>


  );


}