import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import SearchBar from "./SearchBar";
// import Filters from "./Filters";
import "../styles/contentArea.scss";


export default function ContentArea() {


  const [searchQuery,setSearchQuery] = useState("");



  return (

    <main className="content-area">


      <SearchBar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* <Filters /> */}

      <div className="page-content">


        <Outlet 
          context={{
            searchQuery
          }}
        />


      </div>


    </main>

  );

}