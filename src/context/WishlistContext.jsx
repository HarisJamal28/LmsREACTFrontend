import React,{
    createContext,
    useState,
    useEffect,
    useContext
} from "react";


import {
    UserContext
} from "./UserContext";



export const WishlistContext=createContext();





export default function WishlistProvider({children}) {



    const {
        user
    }=useContext(UserContext);





    const [wishlistItems,setWishlistItems]=useState(()=>{


        const saved =
        localStorage.getItem(
            "wishlist"
        );


        return saved
        ?
        JSON.parse(saved)
        :
        [];


    });








    useEffect(()=>{


        localStorage.setItem(

            "wishlist",

            JSON.stringify(wishlistItems)

        );


    },[wishlistItems]);









    useEffect(()=>{


        if(user){


            const guestWishlist =
            JSON.parse(
                localStorage.getItem(
                    "wishlist"
                )
            )
            ||
            [];



            setWishlistItems(prev=>{


                const merged=[
                    ...prev
                ];



                guestWishlist.forEach(item=>{


                    const exists =
                    merged.some(
                        x=>x.id===item.id
                    );



                    if(!exists){

                        merged.push(item);

                    }


                });



                return merged;


            });


        }


    },[user]);









    const addToWishlist=(product)=>{


        setWishlistItems(items=>{


            if(
                items.some(
                    item=>item.id===product.id
                )
            ){

                return items;

            }



            return [

                ...items,

                product

            ];


        });


    };








    const removeFromWishlist=(id)=>{


        setWishlistItems(items=>

            items.filter(
                item=>item.id!==id
            )

        );


    };









    const toggleWishlist=(product)=>{


        const exists =
        wishlistItems.some(
            item=>item.id===product.id
        );



        if(exists){


            removeFromWishlist(product.id);


        }
        else{


            addToWishlist(product);


        }


    };








    const isWishlisted=(id)=>{


        return wishlistItems.some(

            item=>item.id===id

        );


    };








    return (

        <WishlistContext.Provider


        value={{

            wishlistItems,

            addToWishlist,

            removeFromWishlist,

            toggleWishlist,

            isWishlisted

        }}

        >

            {children}

        </WishlistContext.Provider>

    );

}