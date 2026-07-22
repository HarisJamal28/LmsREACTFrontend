import React, {
    useState,
    useContext
} from "react";

import {
    useNavigate
} from "react-router-dom";


import {
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiCheckCircle,
    FiArrowLeft
} from "react-icons/fi";


import { CartContext } from "../context/CartContext";

import { OrderContext } from "../context/OrderContext";

import { UserContext } from "../context/UserContext";


import "../styles/checkout.scss";






export default function Checkout() {



    const navigate = useNavigate();





    // ==========================
    // USER CONTEXT
    // ==========================


    const {
        user

    } = useContext(UserContext);









    // ==========================
    // STATES
    // ==========================


    const [payment,setPayment] = useState("COD");



    const [showLoginModal,setShowLoginModal] = useState(false);





    const [customer,setCustomer] = useState({


        name:"",

        email:"",

        phone:"",

        address:"",

        city:"",

        country:""


    });









    // ==========================
    // CART CONTEXT
    // ==========================


    const {

        cartItems,

        subtotal,

        shipping,

        tax,

        total,

        clearCart


    } = useContext(CartContext);








    // ==========================
    // ORDER CONTEXT
    // ==========================


    const {

        createOrder


    } = useContext(OrderContext);











    // ==========================
    // INPUT HANDLER
    // ==========================


    const handleChange = (e)=>{


        const {

            name,

            value


        } = e.target;




        setCustomer(prev=>({


            ...prev,


            [name]:value


        }));


    };












    // ==========================
    // PLACE ORDER
    // ==========================


    const placeOrder = (e)=>{


        e.preventDefault();






        // ==========================
        // LOGIN CHECK
        // ==========================


        if(!user){


            setShowLoginModal(true);


            return;


        }









        const cleanCustomer = {


            name:customer.name.trim(),


            email:customer.email.trim(),


            phone:customer.phone.trim(),


            address:customer.address.trim(),


            city:customer.city.trim(),


            country:customer.country.trim()


        };









        // ==========================
        // VALIDATION
        // ==========================



        const nameRegex = /^[A-Za-z\s]+$/;


        const phoneRegex = /^[0-9+\-\s]{10,15}$/;


        const locationRegex = /^[A-Za-z\s]+$/;









        if(cartItems.length === 0){


            alert(
                "Your cart is empty."
            );


            return;


        }








        if(
            !nameRegex.test(cleanCustomer.name)

        ){


            alert(
                "Please enter a valid name."
            );


            return;


        }








        if(

            !cleanCustomer.email.includes("@")

            ||

            !cleanCustomer.email.includes(".")


        ){


            alert(
                "Please enter a valid email."
            );


            return;


        }








        if(
            !phoneRegex.test(cleanCustomer.phone)

        ){


            alert(
                "Please enter a valid phone number."
            );


            return;


        }








        if(
            cleanCustomer.address.length < 10

        ){


            alert(
                "Please enter a complete address."
            );


            return;


        }








        if(
            !locationRegex.test(cleanCustomer.city)

        ){


            alert(
                "Please enter a valid city."
            );


            return;


        }








        if(
            !locationRegex.test(cleanCustomer.country)

        ){


            alert(
                "Please enter a valid country."
            );


            return;


        }








        if(!payment){


            alert(
                "Please select payment method."
            );


            return;


        }









        // ==========================
        // CREATE ORDER
        // ==========================



        const order = createOrder({



            items:cartItems,


            subtotal,


            shipping,


            tax,


            total,



            paymentMethod:payment,



            customer:cleanCustomer



        });








        clearCart();





        navigate(

            `/tracking/${order.id}`

        );



    };


        return (


<section className="checkout-page">







<button

className="back-cart-btn"

onClick={()=>navigate("/cart")}

>


<FiArrowLeft/>


Back To Cart


</button>









<div className="checkout-container">











<form

className="checkout-form"

onSubmit={placeOrder}

>




<h1>

Checkout

</h1>








<h2>

Shipping Information

</h2>









<div className="input-group">


<FiUser/>


<input


type="text"


name="name"


value={customer.name}


onChange={handleChange}


placeholder="Full Name"


required


/>



</div>









<div className="two-columns">





<div className="input-group">


<FiMail/>


<input


type="email"


name="email"


value={customer.email}


onChange={handleChange}


placeholder="Email"


required


/>



</div>









<div className="input-group">


<FiPhone/>


<input


type="tel"


name="phone"


value={customer.phone}


onChange={handleChange}


placeholder="Phone"


required


/>



</div>





</div>









<div className="input-group">


<FiMapPin/>


<input


type="text"


name="address"


value={customer.address}


onChange={handleChange}


placeholder="Address"


required


/>



</div>









<div className="two-columns">





<div className="input-group">


<input


type="text"


name="city"


value={customer.city}


onChange={handleChange}


placeholder="City"


required


/>



</div>









<div className="input-group">


<input


type="text"


name="country"


value={customer.country}


onChange={handleChange}


placeholder="Country"


required


/>



</div>






</div>









<h2>

Payment Method

</h2>









<div className="payment-options">





<label>


<input

active

type="radio"


checked={payment==="COD"}


onChange={()=>setPayment("COD")}


/>


Cash On Delivery


</label>









{/* <label>


<input


type="radio"


checked={payment==="CARD"}


onChange={()=>setPayment("CARD")}


/>


Credit / Debit Card


</label> */}





</div>












<button

className="place-order"

type="submit"

>


<FiCheckCircle/>


Place Order


</button>






</form>














<aside className="order-summary">



<h2>

Order Summary

</h2>









<div className="items">


{

cartItems.length===0


?


<h3>

Your cart is empty

</h3>



:



cartItems.map(item=>(



<div

className="summary-item"

key={item.id}

>





<img

src={item.image}

alt={item.name}

/>








<div>


<h3>

{item.name}

</h3>



<span>

Qty: {item.quantity}

</span>



</div>









<strong>


$

{

(

item.price *

item.quantity

).toFixed(2)

}



</strong>







</div>



))



}



</div>












<div className="summary-row">


<span>

Subtotal

</span>



<strong>

${subtotal.toFixed(2)}

</strong>



</div>









<div className="summary-row">


<span>

Shipping

</span>



<strong>


{

shipping===0

?

"FREE"

:

`$${shipping.toFixed(2)}`

}


</strong>



</div>









<div className="summary-row">


<span>

Tax

</span>



<strong>

${tax.toFixed(2)}

</strong>



</div>









<hr/>









<div className="summary-total">


<span>

Total

</span>



<strong>

${total.toFixed(2)}

</strong>



</div>







</aside>









</div>












{/* ==========================
    LOGIN REQUIRED MODAL
========================== */}



{

showLoginModal && (



<div className="login-modal-overlay">





<div className="login-modal">





<h2>

Login Required

</h2>





<p>

You need to login before placing an order.

</p>








<div className="modal-buttons">





<button


className="login-btn"


onClick={()=>navigate("/account")}


>


Login Now


</button>









<button


className="cancel-btn"


onClick={()=>setShowLoginModal(false)}


>


Cancel


</button>






</div>







</div>






</div>




)



}








</section>


);


}