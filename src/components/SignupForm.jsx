import React from "react";


import {
FiUser,
FiMail,
FiLock,
FiPhone,
FiMapPin,
FiGlobe
} from "react-icons/fi";



export default function SignupForm(){


return (

<form className="form signup-form">



<div className="two-columns">


<div className="input-group">

<FiUser/>

<input
placeholder="Full Name"
/>

</div>




<div className="input-group">

<FiPhone/>

<input
placeholder="Phone"
/>

</div>



</div>





<div className="input-group">

<FiMail/>

<input
type="email"
placeholder="Email"
/>

</div>





<div className="two-columns">


<div className="input-group">

<FiLock/>

<input
type="password"
placeholder="Password"
/>

</div>




<div className="input-group">

<FiLock/>

<input
type="password"
placeholder="Confirm Password"
/>

</div>



</div>






<div className="input-group">

<FiMapPin/>

<input
placeholder="Address"
/>

</div>






<div className="two-columns">


<div className="input-group">

<FiGlobe/>

<input
placeholder="City"
/>

</div>




<div className="input-group">

<FiGlobe/>

<input
placeholder="Country"
/>

</div>



</div>






<button className="submit-btn">

Create Account

</button>



</form>

)

}