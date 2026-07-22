import React, { 
    useContext,
    useState
} from "react";

import { 
    useParams,
    useNavigate 
} from "react-router-dom";


import {
    FiStar,
    FiShoppingCart,
    FiHeart,
    FiCheck
} from "react-icons/fi";


import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";


import "../styles/productDetails.scss";


import products from "../data/products";





export default function ProductDetails(){



    const { id } = useParams();


    const navigate = useNavigate();




    const {
        addToCart
    } = useContext(CartContext);





    const {
        toggleWishlist,
        isWishlisted
    } = useContext(WishlistContext);






    const [added,setAdded] = useState(false);

    const [showToast,setShowToast] = useState(false);







    const product = products.find(

        product => product.id === Number(id)

    );







    if(!product){

        return <h1>Product Not Found</h1>;

    }









    const handleAddToCart = ()=>{


        addToCart(product);



        setAdded(true);


        setShowToast(true);




        setTimeout(()=>{


            setAdded(false);


        },2000);




        setTimeout(()=>{


            setShowToast(false);


        },3000);



    };









return (



<div className="product-details">






{/* TOAST */}


{

showToast && (


<div className="cart-toast">


<FiCheck/>


Product added to cart


</div>


)

}









<button 


className="back-btn"


onClick={()=>navigate("/shop")}


>


← Back to Shop


</button>













<div className="product-gallery">


<div className="main-image">


<img

src={product.image}

alt={product.name}

loading="lazy"

/>


</div>


</div>













<div className="product-content">






<p className="category">

{product.category}

</p>









<h1>

{product.name}

</h1>









<div className="rating">


{


[1,2,3,4,5].map(star=>(


<FiStar


key={star}


className={

star <= product.rating

?

"filled"

:

""

}


/>


))


}





<span>

({product.reviews} Reviews)

</span>



</div>









<h2>

${product.price}

</h2>









<div className="tags">


{


product.tags.map(tag=>(


<span key={tag}>

{tag}

</span>


))


}


</div>









<p className="description">

{product.description}

</p>









<div className="product-actions">







<button



className={

added

?

"cart-btn added"

:

"cart-btn"

}



onClick={handleAddToCart}



disabled={added}



>



{

added

?

<>

<FiCheck/>

Added

</>

:

<>

<FiShoppingCart/>

Add To Cart

</>

}



</button>









<button


className={

isWishlisted(product.id)

?

"wishlist-btn active"

:

"wishlist-btn"

}


onClick={()=>toggleWishlist(product)}


>



<FiHeart


className={

isWishlisted(product.id)

?

"active-heart"

:

""

}


/>


{

isWishlisted(product.id)

?

"Remove From Wishlist"

:

"Add To Wishlist"

}



</button>








</div>









</div>












<div className="specifications">





<h2>

Specifications

</h2>






{


Object.entries(product.specifications)

.map(([key,value])=>(


<div key={key}>


<strong>

{key}

</strong>


<span>

{value}

</span>


</div>



))


}






</div>









</div>



);



}