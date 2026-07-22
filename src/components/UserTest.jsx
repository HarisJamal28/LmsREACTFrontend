import React, { useContext } from "react";

import { UserContext } from "../context/UserContext";


export default function UserTest(){


    const {
        user,
        login,
        logout
    } = useContext(UserContext);




    return (

        <div>


            <h2>

                {
                    user
                    ?
                    `Logged in as: ${user.name}`
                    :
                    "No User Logged In"
                }

            </h2>





            <button

                onClick={()=>{

                    login({

                        id:1,

                        name:"Haris",

                        email:"haris@test.com"

                    });

                }}

            >

                Test Login

            </button>





            <button

                onClick={logout}

            >

                Logout

            </button>



        </div>

    );


}