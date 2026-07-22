import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FiPackage,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";

import { OrderContext } from "../context/OrderContext";

import "../styles/orderHistory.scss";



export default function OrderHistory(){


    const navigate = useNavigate();


    const {
        orders
    } = useContext(OrderContext);



    const [currentPage, setCurrentPage] = useState(1);


    const ordersPerPage = 2;



    const totalPages = Math.ceil(
        orders.length / ordersPerPage
    );



    const startIndex = 
        (currentPage - 1) * ordersPerPage;



    const currentOrders = orders.slice(
        startIndex,
        startIndex + ordersPerPage
    );





    const nextPage = () => {

        if(currentPage < totalPages){

            setCurrentPage(prev => prev + 1);

        }

    };





    const previousPage = () => {

        if(currentPage > 1){

            setCurrentPage(prev => prev - 1);

        }

    };







    return (


        <section className="order-history-page">



            <div className="order-history-container">





                {/* <div className="page-header">


                    <h1>
                        My Orders
                    </h1>


                    <p>
                        Track and manage your previous purchases.
                    </p>


                </div> */}









                {
                    orders.length === 0


                    ?


                    <div className="empty-orders">


                        <FiPackage />


                        <h2>
                            No orders yet
                        </h2>


                        <p>
                            Your placed orders will appear here.
                        </p>



                        <button
                            onClick={()=>navigate("/shop")}
                        >

                            Start Shopping

                        </button>



                    </div>





                    :



                    <>



                    <div className="orders-list">



                        {
                            currentOrders.map(order => (



                                <div

                                    className="order-card"

                                    key={order.id}

                                >




                                    <div className="order-header">


                                        <div>


                                            <h2>
                                                {order.id}
                                            </h2>


                                            <p>
                                            Placed on {order.createdAt}
                                            </p>


                                        </div>




                                        <span className="status">

                                            {order.orderStatus}

                                        </span>



                                    </div>









                                    <div className="order-info">



                                        <div>

                                            <span>
                                                Items
                                            </span>


                                            <strong>
                                                {order.items.length}
                                            </strong>

                                        </div>






                                        <div>

                                            <span>
                                                Payment
                                            </span>


                                            <strong>
                                                {order.paymentMethod}
                                            </strong>

                                        </div>






                                        <div>

                                            <span>
                                                Total
                                            </span>


                                            <strong>
                                                ${order.total.toFixed(2)}
                                            </strong>

                                        </div>



                                    </div>









                                    <div className="order-products">


                                        {
                                            order.items
                                            .slice(0,3)
                                            .map(item => (


                                                <img

                                                    key={item.id}

                                                    src={item.image}

                                                    alt={item.name}

                                                />


                                            ))
                                        }


                                    </div>









                                    <button

                                        className="track-btn"

                                        onClick={() =>
                                            navigate(`/tracking/${order.id}`)
                                        }

                                    >

                                        Track Order

                                        <FiArrowRight />

                                    </button>





                                </div>



                            ))
                        }



                    </div>








                    <div className="pagination">



                        <button

                            disabled={currentPage === 1}

                            onClick={previousPage}

                        >

                            <FiChevronLeft />

                            Previous

                        </button>





                        <span>

                            Page {currentPage} of {totalPages}

                        </span>





                        <button

                            disabled={currentPage === totalPages}

                            onClick={nextPage}

                        >

                            Next

                            <FiChevronRight />

                        </button>



                    </div>




                    </>


                }



            </div>



        </section>


    );


}