import React from "react";


export default function AccountSwitch({
    mode,
    setMode
}){


return (

<div className="switch">


<button

className={
mode==="login"
?
"active"
:
""
}

onClick={()=>setMode("login")}

>

Login

</button>




<button

className={
mode==="signup"
?
"active"
:
""
}

onClick={()=>setMode("signup")}

>

Sign Up

</button>



</div>

)

}