import React, {
    createContext,
    useState,
    useEffect,
    useContext
} from "react";


import {
    UserContext
} from "./UserContext";



export const CartContext = createContext();




export default function CartProvider({children}) {



    const {
        user
    } = useContext(UserContext);





    const [cartItems,setCartItems] = useState(()=>{


        const savedCart =
        localStorage.getItem("cart");


        return savedCart
        ?
        JSON.parse(savedCart)
        :
        [];


    });







    // Save cart

    useEffect(()=>{


        localStorage.setItem(

            "cart",

            JSON.stringify(cartItems)

        );


    },[cartItems]);









    // Merge guest cart after login

    useEffect(()=>{


        if(user){


            const guestCart =
            JSON.parse(
                localStorage.getItem("cart")
            )
            ||
            [];



            setCartItems(prev=>{


                const merged=[
                    ...prev
                ];



                guestCart.forEach(item=>{


                    const existing =
                    merged.find(
                        x=>x.id === item.id
                    );



                    if(existing){


                        existing.quantity +=
                        item.quantity;


                    }
                    else{


                        merged.push(item);


                    }


                });



                return merged;


            });



        }


    },[user]);









    const addToCart=(product)=>{


        setCartItems(items=>{


            const existing =
            items.find(
                item=>item.id===product.id
            );



            if(existing){


                return items.map(item=>

                    item.id===product.id

                    ?

                    {
                        ...item,
                        quantity:item.quantity+1
                    }

                    :

                    item

                );


            }






            return [

                ...items,

                {
                    ...product,
                    quantity:1
                }

            ];



        });


    };








    const removeFromCart=(id)=>{


        setCartItems(items=>

            items.filter(
                item=>item.id!==id
            )

        );


    };








    const increaseQuantity=(id)=>{


        setCartItems(items=>

            items.map(item=>

                item.id===id

                ?

                {
                    ...item,
                    quantity:item.quantity+1
                }

                :

                item

            )

        );


    };








    const decreaseQuantity=(id)=>{


        setCartItems(items=>

            items.map(item=>{


                if(
                    item.id===id &&
                    item.quantity>1
                ){

                    return {

                        ...item,

                        quantity:item.quantity-1

                    };


                }


                return item;


            })

        );


    };









    const clearCart=()=>{


        setCartItems([]);


    };









    const subtotal =
    cartItems.reduce(

        (total,item)=>

        total +
        item.price *
        item.quantity

    ,0);





    const shipping =
    subtotal>300
    ?
    0
    :
    15;





    const tax =
    subtotal*0.08;





    const total =
    subtotal+
    shipping+
    tax;








    return (

        <CartContext.Provider


        value={{

            cartItems,

            addToCart,

            removeFromCart,

            increaseQuantity,

            decreaseQuantity,

            clearCart,


            subtotal,

            shipping,

            tax,

            total


        }}

        >

            {children}

        </CartContext.Provider>

    );


}