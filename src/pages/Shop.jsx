import React, {
    useContext,
    useState,
    useEffect
} from "react";


import ProductCard from "../components/ProductCard";

import Filters from "../components/Filters";

import "../styles/shop.scss";

import products from "../data/products";

import { SearchContext } from "../context/SearchContext";





export default function Shop(){



    const {
        searchTerm
    } = useContext(SearchContext);





    const [currentPage,setCurrentPage] = useState(1);






    // ==========================
    // DEFAULT FILTERS
    // ==========================


    const defaultFilters = {


        category:"",


        maxPrice:2500,


        rating:0,


        discount:0,


        deals:false,


        featured:false,


        inStock:false,


        sort:""


    };





    const [filters,setFilters] = useState(defaultFilters);







    const productsPerPage = 8;









    // ==========================
    // FILTER PRODUCTS
    // ==========================


    let filteredProducts = products.filter(product=>{





        const search = searchTerm.toLowerCase();





        // SEARCH


        const matchesSearch =



            product.name
            .toLowerCase()
            .includes(search)



            ||



            product.category
            .toLowerCase()
            .includes(search)



            ||



            product.tags?.some(tag=>

                tag.toLowerCase()
                .includes(search)

            );









        // CATEGORY


        const matchesCategory =


            !filters.category

            ||

            product.category === filters.category;









        // PRICE


        const matchesPrice =


            product.price <= filters.maxPrice;









        // RATING


        let matchesRating = true;



        const productRating = product.rating ?? 0;




        if(filters.rating !== 0){



            if(filters.rating === 5){


                matchesRating = productRating >= 4.5;


            }


            else{


                matchesRating =


                    productRating >= filters.rating

                    &&

                    productRating < filters.rating + 1;


            }


        }









        // DISCOUNT


        const productDiscount =

            product.discount ?? 0;



        const matchesDiscount =


            productDiscount >= filters.discount;









        // DEALS


        const matchesDeals =


            !filters.deals

            ||

            Boolean(product.oldPrice);









        // FEATURED


        const matchesFeatured =


            !filters.featured

            ||

            product.isFeatured === true;









        // STOCK


        const stock = product.stock ?? 1;



        const matchesStock =


            !filters.inStock

            ||

            stock > 0;









        return (


            matchesSearch

            &&

            matchesCategory

            &&

            matchesPrice

            &&

            matchesRating

            &&

            matchesDiscount

            &&

            matchesDeals

            &&

            matchesFeatured

            &&

            matchesStock


        );



    });











    // ==========================
    // SORTING
    // ==========================


    if(filters.sort === "price-low"){


        filteredProducts.sort(

            (a,b)=>

            a.price - b.price

        );


    }






    if(filters.sort === "price-high"){


        filteredProducts.sort(

            (a,b)=>

            b.price - a.price

        );


    }







    if(filters.sort === "rating-high"){


        filteredProducts.sort(

            (a,b)=>

            (b.rating ?? 0)

            -

            (a.rating ?? 0)

        );


    }







    if(filters.sort === "newest"){


        filteredProducts.sort(

            (a,b)=>

            b.id - a.id

        );


    }













    // ==========================
    // RESET PAGE WHEN FILTER CHANGES
    // ==========================


    useEffect(()=>{


        setCurrentPage(1);


    },[

        searchTerm,

        filters

    ]);












    // ==========================
    // PAGINATION
    // ==========================



    const totalPages = Math.ceil(

        filteredProducts.length /

        productsPerPage

    );






    const startIndex =


        (currentPage - 1)

        *

        productsPerPage;








    const currentProducts =


        filteredProducts.slice(


            startIndex,


            startIndex + productsPerPage


        );













return (



<section className="shop-page">










    <Filters



        filters={filters}



        setFilters={setFilters}



        clearFilters={()=>


            setFilters(defaultFilters)


        }



    />













    <div className="product-grid">



        {


            currentProducts.length > 0



            ?



            currentProducts.map(product=>(



                <ProductCard


                    key={product.id}


                    product={product}


                />



            ))



            :



            <h2 className="no-products">


                No products found


            </h2>



        }



    </div>












    {

        totalPages > 1 && (



            <div className="pagination">





                <button


                    disabled={currentPage === 1}


                    onClick={()=>


                        setCurrentPage(

                            prev=>prev-1

                        )


                    }


                >


                    Previous


                </button>









                {


                    [...Array(totalPages)]

                    .map((_,index)=>(



                        <button


                            key={index}



                            className={

                                currentPage === index + 1

                                ?

                                "active"

                                :

                                ""

                            }



                            onClick={()=>


                                setCurrentPage(

                                    index + 1

                                )


                            }


                        >


                            {index + 1}



                        </button>



                    ))



                }









                <button


                    disabled={currentPage === totalPages}


                    onClick={()=>


                        setCurrentPage(

                            prev=>prev+1

                        )


                    }


                >


                    Next


                </button>







            </div>



        )


    }









</section>



);


}