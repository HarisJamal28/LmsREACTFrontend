import optimizeImage from "../utils/ImageOptimiser";


const categories = [

    {
        name:"Electronics",

        image: optimizeImage(
            "https://images.unsplash.com/photo-1498049794561-7780e7231661",
            600
        ),

        className:"electronics"
    },


    {
        name:"Clothing",

        image: optimizeImage(
            "https://images.unsplash.com/photo-1445205170230-053b83016050",
            600
        ),

        className:"clothing"
    },


    {
        name:"Appliances",

        image: optimizeImage(
            "https://images.unsplash.com/photo-1556911220-bff31c812dba",
            600
        ),

        className:"appliances"
    },


    {
        name:"Furniture",

        image: optimizeImage(
            "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
            600
        ),

        className:"furniture"
    },


    {
        name:"Accessories",

        image: optimizeImage(
            "https://images.unsplash.com/photo-1523779917675-b6ed3a42a561",
            600
        ),

        className:"accessories"
    }

];


export default categories;