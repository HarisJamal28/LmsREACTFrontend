import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiTag,
  FiArrowRight
} from "react-icons/fi";

import "../styles/cart.scss";


export default function Cart() {


  const navigate = useNavigate();


  const {

    cartItems,

    increaseQuantity,

    decreaseQuantity,

    removeFromCart,

    subtotal,

    shipping,

    tax,

    total


  } = useContext(CartContext);





  return (


<section className="cart-page">





<div className="cart-left">



{

cartItems.length === 0 ?


<h2>
Your cart is empty
</h2>


:

cartItems.map(item=>(


<div
className="cart-item"
key={item.id}
>


<img
src={item.image}
alt={item.name}
/>



<div className="item-details">


<p className="category">

{item.category}

</p>



<h2>

{item.name}

</h2>



<h3>

${item.price}

</h3>


</div>





<div className="item-controls">



<div className="quantity">


<button
onClick={()=>decreaseQuantity(item.id)}
>

<FiMinus/>

</button>




<span>

{item.quantity}

</span>




<button
onClick={()=>increaseQuantity(item.id)}
>

<FiPlus/>

</button>


</div>






<button

className="remove-btn"

onClick={()=>removeFromCart(item.id)}

>


<FiTrash2/>

Remove


</button>



</div>




</div>


))


}



</div>










<aside className="checkout-panel">



<h2>

Order Summary

</h2>




<div className="summary-row">

<span>
Subtotal
</span>

<span>
${subtotal.toFixed(2)}
</span>

</div>






<div className="summary-row">

<span>
Shipping
</span>

<span>

{
shipping === 0

?

"FREE"

:

`$${shipping.toFixed(2)}`

}

</span>


</div>






<div className="summary-row">

<span>
Tax
</span>


<span>

${tax.toFixed(2)}

</span>


</div>





<hr/>





<div className="summary-row total">


<span>

Total

</span>


<span>

${total.toFixed(2)}

</span>


</div>







<div className="promo">


<label>

<FiTag/>

Promo Code

</label>


<input

placeholder="Enter coupon"

/>


<button>

Apply

</button>


</div>





{/* 

<div className="benefits">

<p>
✓ Secure Checkout
</p>

<p>
✓ Free Returns
</p>

<p>
✓ Fast Delivery
</p>


</div> */}







<button

className="checkout-btn"

disabled={cartItems.length === 0}

onClick={()=>{

    if(cartItems.length > 0){

        navigate("/checkout");

    }

}}

>


Proceed To Checkout


<FiArrowRight/>


</button>






</aside>





</section>


  );


}