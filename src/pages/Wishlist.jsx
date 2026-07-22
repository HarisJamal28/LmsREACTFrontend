import React, { useContext } from "react";

import ProductCard from "../components/ProductCard";

import {
    WishlistContext
} from "../context/WishlistContext";

import "../styles/wishlist.scss";



export default function Wishlist() {


    const {
        wishlistItems
    } = useContext(WishlistContext);





    return (


        <section className="wishlist-page">





            <div className="wishlist-header">


                <h1>
                    My Wishlist
                </h1>


                <p>
                    Save your favorite products and shop them anytime.
                </p>


            </div>









            {
                wishlistItems.length === 0 ? (


                    <div className="empty-wishlist">


                        <h2>
                            Your wishlist is empty ❤️
                        </h2>


                        <p>
                            Add products you love to see them here.
                        </p>


                    </div>



                ) : (



                    <div className="wishlist-grid">


                        {
                            wishlistItems.map(product => (


                                <ProductCard

                                    key={product.id}

                                    product={product}

                                />


                            ))
                        }



                    </div>


                )
            }







        </section>


    );


}