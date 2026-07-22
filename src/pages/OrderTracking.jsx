import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    FiCheck,
    FiPackage,
    FiTruck,
    FiHome,
    FiArrowLeft,
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin
} from "react-icons/fi";


import { OrderContext } from "../context/OrderContext";

import "../styles/orderTracking.scss";



export default function OrderTracking(){


    const { id } = useParams();

    const navigate = useNavigate();




    const {
        orders
    } = useContext(OrderContext);






    const order = orders.find(

        order => order.id === id

    );







    if(!order){


        return (

            <section className="order-tracking-page">


                <h2>
                    Order not found
                </h2>



                <button

                    onClick={()=>navigate("/orders")}

                >

                    View Orders

                </button>



            </section>

        );


    }








    const steps = [


        {

            title:"Order Placed",

            icon:<FiCheck />,

            completed:true

        },



        {

            title:"Processing",

            icon:<FiPackage />,

            completed:true

        },



        {

            title:"Shipped",

            icon:<FiTruck />,

            completed:false

        },



        {

            title:"Delivered",

            icon:<FiHome />,

            completed:false

        }


    ];









return (


<section className="order-tracking-page">







<button

className="back-btn"

onClick={()=>navigate("/orders")}

>


<FiArrowLeft />


Back to Orders


</button>









<div className="tracking-container">







<div className="tracking-header">



<h1>

Order Tracking

</h1>




<p>

Order ID:

<strong>

{order.id}

</strong>

</p>





<p>

Placed on:

<strong>

{order.createdAt}

</strong>

</p>




</div>













{/* CUSTOMER INFORMATION */}





<div className="customer-card">



<h2>

Customer Information

</h2>






<div className="customer-grid">





<div>


<FiUser/>


<span>
Name
</span>


<strong>

{

order.customer?.name || "N/A"

}

</strong>



</div>









<div>


<FiMail/>


<span>
Email
</span>


<strong>

{

order.customer?.email || "N/A"

}

</strong>



</div>









<div>


<FiPhone/>


<span>
Phone
</span>


<strong>

{

order.customer?.phone || "N/A"

}

</strong>



</div>









<div>


<FiMapPin/>


<span>
Shipping Address
</span>


<strong>


{

order.customer

?

`${order.customer.address}, ${order.customer.city}, ${order.customer.country}`

:

"N/A"


}


</strong>



</div>





</div>





</div>













{/* STATUS */}





<div className="status-card">



<h2>

Order Status

</h2>








<div className="timeline">





{

steps.map((step,index)=>(



<div


className={

step.completed

?

"timeline-item active"

:

"timeline-item"


}


key={index}



>





<div className="icon">


{step.icon}


</div>







<div>


<h3>

{step.title}

</h3>




{

step.completed &&

<span>

Completed

</span>


}





</div>





</div>



))

}






</div>





</div>













{/* ORDER DETAILS */}







<div className="order-details">





<h2>

Order Details

</h2>









{

order.items.map(item=>(



<div


className="order-item"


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



<p>

Quantity: {item.quantity}

</p>



</div>









<strong>


${

(item.price * item.quantity)

.toFixed(2)


}



</strong>








</div>




))



}









</div>















{/* PAYMENT */}







<div className="payment-card">





<div>


<span>

Payment Method

</span>



<h3>

{order.paymentMethod}

</h3>



</div>










<div>


<span>

Payment Status

</span>



<h3 className="success">

{

order.paymentMethod === "COD"

?

"Pending"

:

"Paid"

}


</h3>



</div>









<div>


<span>

Total Amount

</span>



<h3>

${order.total.toFixed(2)}

</h3>



</div>








</div>












</div>








</section>



);


}