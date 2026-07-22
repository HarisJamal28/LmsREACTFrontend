import React, { useState, useContext } from "react";

import {
    FiMail,
    FiLock
} from "react-icons/fi";


import {
    UserContext
} from "../context/UserContext";



export default function LoginForm(){



    const {
        login
    } = useContext(UserContext);





    const [email,setEmail] = useState("");

    const [password,setPassword] = useState("");






const handleSubmit = (e)=>{


    e.preventDefault();


    console.log("Login clicked");



    const user = {


        id:1,


        name:"Haris Jamal",


        email:email


    };



    console.log("Sending user:", user);



    login(user);



};







return (


<form 

className="form"

onSubmit={handleSubmit}

>





<div className="input-group">



<FiMail/>



<input

type="email"

placeholder="Email"

value={email}

onChange={(e)=>
    setEmail(e.target.value)
}

/>



</div>







<div className="input-group">



<FiLock/>




<input

type="password"

placeholder="Password"

value={password}

onChange={(e)=>
    setPassword(e.target.value)
}

/>



</div>







<button 

className="submit-btn"

type="submit"

>

Login


</button>





</form>


);


}