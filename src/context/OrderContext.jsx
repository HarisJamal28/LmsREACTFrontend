import React,{
    createContext,
    useState,
    useEffect,
    useContext
} from "react";


import {
    UserContext
} from "./UserContext";



export const OrderContext=createContext();





export default function OrderProvider({children}) {



const {
    user
}=useContext(UserContext);





const [orders,setOrders]=useState(()=>{


    const saved =
    localStorage.getItem(
        "orders"
    );


    return saved
    ?
    JSON.parse(saved)
    :
    [];


});







useEffect(()=>{


    localStorage.setItem(

        "orders",

        JSON.stringify(orders)

    );


},[orders]);








const generateOrderID=()=>{


    return (

        "ORD-" +

        Math.floor(
            100000+
            Math.random()*900000
        )

    );


};








const createOrder=({


    items,

    total,

    paymentMethod,

    customer


})=>{





const newOrder={


    id:generateOrderID(),


    userId:user?.id,


    items,


    total,


    paymentMethod,


    customer,



    paymentStatus:

    paymentMethod==="COD"

    ?

    "Pending"

    :

    "Paid",




    orderStatus:"Placed",



    createdAt:
    new Date().toLocaleString()


};







setOrders(prev=>[

    ...prev,

    newOrder

]);





return newOrder;


};







return (

<OrderContext.Provider


value={{

    orders,

    createOrder

}}


>

{children}


</OrderContext.Provider>

);


}