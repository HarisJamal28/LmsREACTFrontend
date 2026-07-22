import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiHeart,
  FiShoppingCart,
  FiStar
} from "react-icons/fi";


import "../styles/productCard.scss";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";



export default function ProductCard({ 
    product
}) {


  const navigate = useNavigate();



  const [imageLoaded, setImageLoaded] = useState(false);


  const [added, setAdded] = useState(false);




  const {
    addToCart
  } = useContext(CartContext);





  const {
    toggleWishlist,
    isWishlisted
  } = useContext(WishlistContext);








  const handleAddToCart = (e)=>{


    e.stopPropagation();


    addToCart(product);



    setAdded(true);



    setTimeout(()=>{


      setAdded(false);


    },1500);



  };









  return (


    <div

      className="product-card"

      onClick={() => navigate(`/product/${product.id}`)}

    >







      <div className="product-image">







        {
          !imageLoaded && (

            <div className="image-loader"></div>

          )
        }







        <img

          src={product.image}

          alt={product.name}

          loading="lazy"

          onLoad={() => setImageLoaded(true)}

          onError={(e)=>{

            e.target.src =
            "https://via.placeholder.com/400";

          }}

          className={
            imageLoaded ? "loaded" : ""
          }

        />












        <button


          className="wishlist-btn"


          onClick={(e)=>{


            e.stopPropagation();


            toggleWishlist(product);


          }}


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



        </button>








{
    product.discount && (

        <span className="discount">

            -{product.discount}%

        </span>

    )
}







      </div>













      <div className="product-info">








        <p className="category">

          {product.category}

        </p>









        <h3>

          {product.name}

        </h3>









        <div className="rating">



          {

            [1,2,3,4,5].map((star)=>(



              <FiStar

                key={star}


                className={

                  star <= Math.round(product.rating)

                  ?

                  "filled"

                  :

                  ""

                }

              />


            ))

          }






          <span>

            {product.rating}

          </span>






        </div>












        <div className="product-bottom">







          <div className="price-container">





            <span className="price">

              ${product.price}

            </span>









            {

              product.oldPrice && (


                <span className="old-price">

                  ${product.oldPrice}

                </span>


              )

            }





          </div>













          <button 



            className={

              added

              ?

              "cart-btn added"

              :

              "cart-btn"

            }



            onClick={handleAddToCart}


          >




            {

              added

              ?

              "✓"

              :

              <FiShoppingCart />

            }





          </button>









        </div>








      </div>







    </div>


  );


}