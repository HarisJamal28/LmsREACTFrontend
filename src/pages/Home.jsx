import React from "react";
import { Link } from "react-router-dom";
import "../styles/home.scss";
import categories from "../data/categories";





export default function Home(){


return (


<section className="home-page">





{/* HERO SECTION */}


<div className="hero">



<div className="hero-content">



<p className="hero-tag">

NEW COLLECTION 2026

</p>





<h1>

Premium Products.
<br/>

Better Shopping Experience.

</h1>





<p>

Discover electronics, fashion,
and lifestyle products curated for you.

</p>







<div className="hero-buttons">


<Link
to="/shop"
>

Shop Now

</Link>




<Link
to="/deals"
>

View Deals

</Link>



</div>




</div>









<div className="hero-image">


<img

src="https://images.unsplash.com/photo-1441986300917-64674bd600d8"

alt="shopping"

/>


</div>





</div>









{/* CATEGORY SECTION */}



<div className="section-header">


<h2>

Shop By Category

</h2>


<p>

Explore products designed for your lifestyle.

</p>


</div>









<div className="category-grid">



{

categories.map((category)=>(



<div

key={category.name}

className={`category-card ${category.className}`}

>



<img

src={category.image}

alt={category.name}

/>






<div className="overlay">


<h2>

{category.name}

</h2>



<span>

Explore Collection

</span>



</div>







<Link

to="/shop"

className="shop-explore"

>

Explore


<span>

→

</span>


</Link>





</div>



))


}





</div>









{/* FEATURE SECTION */}



<div className="home-features">





<div>

<h3>
🚚 Fast Delivery
</h3>

<p>
Quick and reliable shipping.
</p>

</div>






<div>

<h3>
🔒 Secure Payment
</h3>

<p>
Safe checkout experience.
</p>

</div>






<div>

<h3>
⭐ Quality Products
</h3>

<p>
Premium verified products.
</p>

</div>






<div>

<h3>
↩ Easy Returns
</h3>

<p>
Hassle free return policy.
</p>

</div>






</div>









</section>


);


}