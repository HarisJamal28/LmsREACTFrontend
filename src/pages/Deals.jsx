import React from "react";

import ProductCard from "../components/ProductCard";

import products from "../data/products";

import "../styles/deals.scss";



export default function Deals() {



    const deals = products.filter(
        product => product.oldPrice
    );




    // Group products dynamically by dealType

    const groupedDeals = deals.reduce(
        (groups, product)=>{


            const type =
            product.dealType || "Special Deals";



            if(!groups[type]){

                groups[type] = [];

            }



            groups[type].push(product);



            return groups;


        },
        {}
    );






    return (


        <section className="deals-page">



            {
                Object.entries(groupedDeals)
                .map(
                    ([dealType,dealProducts])=>(


                    <div
                        className="deal-section"
                        key={dealType}
                    >



                        <h2>

                            {
                                dealType === "Flash Sale"
                                &&
                                "⚡ "
                            }


                            {
                                dealType === "Best Seller"
                                &&
                                "🔥 "
                            }


                            {
                                dealType === "Clearance"
                                &&
                                "🏷️ "
                            }


                            {dealType}


                        </h2>







                        <div className="deal-grid">


                            {
                                dealProducts.map(product=>(


                                    <ProductCard

                                        key={product.id}

                                        product={product}

                                    />


                                ))

                            }


                        </div>




                    </div>



                ))

            }







        </section>


    );


}