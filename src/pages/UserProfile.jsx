import React, {
    useContext
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    FiUser,
    FiPackage,
    FiTruck,
    FiHeart,
    FiClock,
    FiLogOut
} from "react-icons/fi";

import {
    UserContext
} from "../context/UserContext";

import {
    OrderContext
} from "../context/OrderContext";

import {
    WishlistContext
} from "../context/WishlistContext";

import "../styles/userprofile.scss";

export default function UserProfile() {

    const navigate = useNavigate();

    const {
        user,
        logout
    } = useContext(UserContext);

    const {
        orders
    } = useContext(OrderContext);

    const {
        wishlistItems
    } = useContext(WishlistContext);



    // ======================
    // USER ORDERS
    // ======================

    const userOrders = orders.filter(

        order => order.userId === user.id

    );



    // ======================
    // ACTIVE ORDERS
    // ======================

    const activeOrders = userOrders.filter(

        order => order.orderStatus !== "Delivered"

    );



    // ======================
    // TOTAL SPENT
    // ======================

    const totalSpent = userOrders.reduce(

        (sum, order) => sum + order.total,

        0

    );



    // ======================
    // MEMBER SINCE
    // ======================

    const memberSince = "July 2026";



    return (

        <div className="profile-card">

            {/* HEADER */}

            <div className="profile-header">

                <div className="avatar">

                    <FiUser />

                </div>

                <div className="profile-info">

                    <h1>

                        {user.name}

                    </h1>

                    <p>

                        {user.email}

                    </p>

                    <span>

                        Member Since {memberSince}

                    </span>

                </div>

            </div>



            {/* STATS */}

            <div className="profile-stats">

                <div>

                    <FiPackage />

                    <h3>

                        {userOrders.length}

                    </h3>

                    <p>

                        Orders

                    </p>

                </div>



                <div>

                    <FiHeart />

                    <h3>

                        {wishlistItems.length}

                    </h3>

                    <p>

                        Wishlist

                    </p>

                </div>



                <div>

                    <FiTruck />

                    <h3>

                        {activeOrders.length}

                    </h3>

                    <p>

                        Active Orders

                    </p>

                </div>



                <div>

                    <FiClock />

                    <h3>

                        ${totalSpent.toFixed(2)}

                    </h3>

                    <p>

                        Total Spent

                    </p>

                </div>

            </div>



            {/* ACTIONS */}

            <div className="profile-actions">

                <button
                    onClick={() => navigate("/orders")}
                >

                    <FiPackage />

                    Order History

                </button>



                <button

                    onClick={() => {

                        if (activeOrders.length > 0) {

                            navigate(
                                `/tracking/${activeOrders[0].id}`
                            );

                        }

                        else {

                            alert(
                                "You have no active orders."
                            );

                        }

                    }}

                >

                    <FiTruck />

                    Track Orders

                </button>



                <button

                    className="logout-btn"

                    onClick={logout}

                >

                    <FiLogOut />

                    Logout

                </button>

            </div>

        </div>

    );

}