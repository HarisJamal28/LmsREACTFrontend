import React, {
    useState,
    useContext
} from "react";


import AccountBanner from "../components/AccountBanner";
import AccountSwitch from "../components/AccountSwitch";
import LoginForm from "../components/LoginForm";
import SignupForm from "../components/SignupForm";
import UserProfile from "./UserProfile";


import {
    UserContext
} from "../context/UserContext";


import "../styles/account.scss";



export default function Account(){


    const {
        user
    } = useContext(UserContext);



    const [mode,setMode] = useState("login");





    return (


        <section className="account-page">


            {


                user ?


                <UserProfile />


                :



                <div className="account-container">


                    <AccountBanner />



                    <div className="account-form">


                        <AccountSwitch

                            mode={mode}

                            setMode={setMode}

                        />



                        {


                            mode === "login"


                            ?


                            <LoginForm />


                            :


                            <SignupForm />


                        }



                    </div>



                </div>



            }



        </section>


    );


}