import React from "react";


import {
    FiFilter,
    FiDollarSign,
    FiTag,
    FiZap,
    FiCheckCircle,
    FiAward,
    FiX,
    FiStar,
    FiPercent,
    FiArrowDown
} from "react-icons/fi";


import "../styles/filter.scss";

import products from "../data/products";





export default function Filters({

    filters,

    setFilters,

    clearFilters

}) {





    const updateFilter = (key,value)=>{


        setFilters(prev=>({

            ...prev,

            [key]:value

        }));

    };









    // ==========================
    // Dynamic Categories
    // ==========================


    const categories = [


        ...new Set(

            products.map(

                product=>product.category

            )

        )


    ];











return (


<div className="filters">









    {/* TITLE */}


    <div className="filter-title">


        <FiFilter />


        <h3>
            Filters
        </h3>


    </div>












    {/* CATEGORY */}


    <div className="filter-group">


        <label>

            <FiTag />

            Category

        </label>





        <select


            value={filters.category}


            onChange={e=>

                updateFilter(

                    "category",

                    e.target.value

                )

            }


        >


            <option value="">

                All Categories

            </option>




            {

                categories.map(category=>(


                    <option

                        key={category}

                        value={category}

                    >

                        {category}

                    </option>


                ))

            }



        </select>



    </div>













    {/* PRICE */}


    <div className="filter-group">


        <label>

            <FiDollarSign/>

            Maximum Price

        </label>





        <input


            type="range"


            min="0"


            max="2500"


            step="25"


            value={filters.maxPrice}



            onChange={e=>

                updateFilter(

                    "maxPrice",

                    Number(e.target.value)

                )

            }


        />




        <span>

            ${filters.maxPrice}

        </span>



    </div>














{/* RATING */}

<div className="filter-group">


<label>

    <FiStar/>

    Rating

</label>





<select


value={filters.rating}


onChange={e=>

    updateFilter(

        "rating",

        Number(e.target.value)

    )

}


>


<option value="0">

    All Ratings

</option>



<option value="1">

    ⭐ 1 Star

</option>



<option value="2">

    ⭐⭐ 2 Stars

</option>



<option value="3">

    ⭐⭐⭐ 3 Stars

</option>



<option value="4">

    ⭐⭐⭐⭐ 4 Stars

</option>



<option value="5">

    ⭐⭐⭐⭐⭐ 5 Stars

</option>



</select>



</div>















    {/* DISCOUNT */}



    <div className="filter-group">


        <label>

            <FiPercent/>

            Discount

        </label>





        <select


            value={filters.discount}



            onChange={e=>

                updateFilter(

                    "discount",

                    Number(e.target.value)

                )

            }


        >



            <option value="0">

                Any Discount

            </option>



            <option value="10">

                10% or more

            </option>



            <option value="20">

                20% or more

            </option>



            <option value="30">

                30% or more

            </option>



            <option value="50">

                50% or more

            </option>



        </select>



    </div>














    {/* SORT */}



    <div className="filter-group">


        <label>

            <FiArrowDown/>

            Sort

        </label>




        <select


            value={filters.sort}



            onChange={e=>

                updateFilter(

                    "sort",

                    e.target.value

                )

            }


        >



            <option value="">

                Default

            </option>



            <option value="price-low">

                Price: Low → High

            </option>



            <option value="price-high">

                Price: High → Low

            </option>



            <option value="rating-high">

                Highest Rated

            </option>



            <option value="newest">

                Newest Products

            </option>



        </select>



    </div>
















    {/* CHECKBOX FILTERS */}





    <div className="filter-check">


        <input


            type="checkbox"


            checked={filters.deals}



            onChange={e=>

                updateFilter(

                    "deals",

                    e.target.checked

                )

            }


        />



        <label>


            <FiZap/>

            Deals Only


        </label>


    </div>














    <div className="filter-check">


        <input


            type="checkbox"


            checked={filters.featured}



            onChange={e=>

                updateFilter(

                    "featured",

                    e.target.checked

                )

            }


        />



        <label>


            <FiAward/>

            Featured Products


        </label>


    </div>














    <div className="filter-check">


        <input


            type="checkbox"


            checked={filters.inStock}



            onChange={e=>

                updateFilter(

                    "inStock",

                    e.target.checked

                )

            }


        />



        <label>


            <FiCheckCircle/>

            In Stock Only


        </label>


    </div>
















    {/* CLEAR FILTER */}



    <button


        className="clear-filter"


        onClick={clearFilters}


    >



        <FiX/>


        Clear Filters



    </button>







</div>


);


}