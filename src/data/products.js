import optimizeImage from "../utils/ImageOptimiser";

const products = [

{
    id:1,
    name:"Sony WH-1000XM5 Wireless Headphones",
    category:"Electronics",
    price:299,
    oldPrice:349,
    discount:14,
    dealType:"Flash Sale",
    dealExpiry:"2026-08-01",
    isFeatured:true,
    stock:25,

    rating:4.8,
    reviews:245,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    ),

    tags:["Wireless","Bluetooth","Noise Cancelling"],

    description:
    "Premium wireless headphones with industry-leading noise cancellation.",

    specifications:{
        Brand:"Sony",
        Battery:"30 Hours",
        Warranty:"1 Year"
    }
},


{
    id:2,
    name:"Premium Cotton Shirt",
    category:"Clothing",

    price:45,
    oldPrice:60,
    discount:25,

    dealType:"Weekend Deal",
    dealExpiry:"2026-08-05",

    stock:50,

    rating:4.5,
    reviews:120,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    ),

    tags:["Cotton","Casual","Summer"],

    description:
    "Comfortable premium cotton shirt for everyday wear.",

    specifications:{
        Fabric:"100% Cotton",
        Fit:"Regular Fit",
        Size:"S-XL"
    }
},


{
    id:3,
    name:"Apple Watch Series 9",
    category:"Electronics",

    price:399,
    oldPrice:449,
    discount:11,

    dealType:"Best Seller",
    dealExpiry:"2026-08-10",

    isFeatured:true,
    stock:18,

    rating:4.9,
    reviews:530,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
    ),

    tags:["Smart Watch","Fitness","GPS"],

    description:
    "Advanced smartwatch with health tracking features.",

    specifications:{
        Brand:"Apple",
        Battery:"18 Hours",
        Warranty:"1 Year"
    }
},


{
    id:4,
    name:"Nike Air Max Running Shoes",
    category:"Footwear",

    price:120,
    oldPrice:150,
    discount:20,

    dealType:"Sports Deal",

    stock:35,

    rating:4.7,
    reviews:340,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    ),

    tags:["Sports","Running","Comfort"],

    description:
    "Lightweight running shoes designed for everyday performance.",

    specifications:{
        Material:"Mesh",
        Sizes:"7-12",
        Sole:"Rubber"
    }
},


{
    id:5,
    name:"Leather Backpack",
    category:"Accessories",

    price:85,
    oldPrice:110,
    discount:23,

    dealType:"Clearance",

    stock:40,

    rating:4.6,
    reviews:98,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    ),

    tags:["Leather","Travel","Premium"],

    description:
    "Durable leather backpack for work and travel.",

    specifications:{
        Material:"Genuine Leather",
        Capacity:"25L",
        Warranty:"6 Months"
    }
},


{
    id:6,
    name:"MacBook Pro 14 Inch",
    category:"Electronics",

    price:1999,
    oldPrice:2199,
    discount:9,

    dealType:"Premium Deal",

    isFeatured:true,
    stock:12,

    rating:4.9,
    reviews:850,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
    ),

    tags:["Laptop","Apple","M3 Chip"],

    description:
    "Professional laptop built for developers and creators.",

    specifications:{
        Processor:"Apple M3",
        RAM:"16GB",
        Storage:"512GB"
    }
},


{
    id:7,
    name:"Classic Denim Jacket",
    category:"Clothing",

    price:70,
    oldPrice:95,
    discount:26,

    dealType:"Winter Sale",

    stock:30,

    rating:4.4,
    reviews:75,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1551028719-00167b16eac5"
    ),

    tags:["Denim","Winter","Casual"],

    description:
    "Classic denim jacket with modern styling.",

    specifications:{
        Material:"Denim",
        Fit:"Regular",
        Sizes:"S-XXL"
    }
},


{
    id:8,
    name:"Samsung Galaxy S25",
    category:"Electronics",

    price:899,
    oldPrice:999,
    discount:10,

    dealType:"Flash Sale",

    stock:20,

    rating:4.8,
    reviews:620,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    ),

    tags:["Smartphone","Android","5G"],

    description:
    "Flagship smartphone with powerful performance.",

    specifications:{
        Brand:"Samsung",
        Storage:"256GB",
        Battery:"5000mAh"
    }
},


{
    id:9,
    name:"Minimalist Wrist Watch",
    category:"Accessories",

    price:150,
    oldPrice:200,
    discount:25,

    dealType:"Luxury Deal",

    stock:15,

    rating:4.5,
    reviews:180,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d"
    ),

    tags:["Luxury","Classic","Steel"],

    description:
    "Elegant wrist watch for formal occasions.",

    specifications:{
        Material:"Stainless Steel",
        Movement:"Quartz",
        Warranty:"2 Years"
    }
},


{
    id:10,
    name:"Gaming Mechanical Keyboard",
    category:"Electronics",

    price:110,
    oldPrice:140,
    discount:21,

    dealType:"Gaming Deal",

    stock:60,

    rating:4.7,
    reviews:410,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3"
    ),

    tags:["Gaming","RGB","Mechanical"],

    description:
    "Mechanical keyboard designed for gamers.",

    specifications:{
        Switch:"Mechanical",
        Lighting:"RGB",
        Connection:"USB-C"
    }
},


{
    id: 11,
    name: "Apple AirPods Pro 2",
    category: "Electronics",
    price: 249,
    oldPrice: 279,
    rating: 4.8,
    reviews: 340,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434",
        500
    ),

    tags: ["audio", "wireless", "earbuds"],

    description:
    "Premium wireless earbuds with active noise cancellation and immersive sound.",

    specifications:{
        Brand:"Apple",
        Connectivity:"Bluetooth",
        Battery:"Up to 6 hours"
    }
},


{
    id:12,
    name:"Mechanical Gaming Keyboard",
    category:"Gaming",
    price:89,
    rating:4.6,
    reviews:120,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
        500
    ),

    tags:["keyboard","gaming","rgb"],

    description:
    "RGB mechanical keyboard designed for gamers and professionals.",

    specifications:{
        Switches:"Mechanical",
        Lighting:"RGB",
        Connection:"USB"
    }
},


{
    id:13,
    name:"Smart Fitness Watch",
    category:"Wearables",
    price:129,
    oldPrice:159,
    rating:4.5,
    reviews:210,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
        500
    ),

    tags:["watch","fitness","smart"],

    description:
    "Track your health, workouts, and daily activities.",

    specifications:{
        Display:"AMOLED",
        Battery:"7 Days",
        WaterResistance:"Yes"
    }
},


{
    id:14,
    name:"Premium Leather Backpack",
    category:"Fashion",
    price:75,
    rating:4.7,
    reviews:95,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
        500
    ),

    tags:["bag","travel","leather"],

    description:
    "Stylish leather backpack suitable for work and travel.",

    specifications:{
        Material:"Leather",
        Capacity:"25L",
        Compartments:"Multiple"
    }
},


{
    id:15,
    name:"Running Sports Shoes",
    category:"Footwear",
    price:110,
    rating:4.6,
    reviews:180,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
        500
    ),

    tags:["shoes","sports","running"],

    description:
    "Lightweight running shoes with comfortable cushioning.",

    specifications:{
        Material:"Mesh",
        Type:"Running",
        Sole:"Rubber"
    }
},


{
    id:16,
    name:"Modern Sunglasses",
    category:"Fashion",
    price:45,
    rating:4.4,
    reviews:70,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
        500
    ),

    tags:["glasses","fashion"],

    description:
    "Classic sunglasses with UV protection.",

    specifications:{
        Protection:"UV400",
        Frame:"Metal",
        Style:"Classic"
    }
},


{
    id:17,
    name:"Ceramic Coffee Mug",
    category:"Home",
    price:18,
    rating:4.8,
    reviews:150,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d",
        500
    ),

    tags:["coffee","kitchen","mug"],

    description:
    "Minimal ceramic mug perfect for everyday coffee.",

    specifications:{
        Material:"Ceramic",
        Capacity:"350ml",
        DishwasherSafe:"Yes"
    }
},


{
    id:18,
    name:"Wireless Charging Pad",
    category:"Electronics",
    price:35,
    rating:4.3,
    reviews:90,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07",
        500
    ),

    tags:["charger","wireless","mobile"],

    description:
    "Fast wireless charger compatible with modern smartphones.",

    specifications:{
        Power:"15W",
        Type:"Wireless",
        Port:"USB-C"
    }
},


{
    id:19,
    name:"Desk Lamp",
    category:"Home",
    price:40,
    rating:4.5,
    reviews:85,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
        500
    ),

    tags:["lamp","desk","office"],

    description:
    "Modern LED desk lamp for study and office spaces.",

    specifications:{
        Light:"LED",
        Brightness:"Adjustable",
        Power:"USB"
    }
},


{
    id:20,
    name:"Digital Camera",
    category:"Photography",
    price:699,
    rating:4.7,
    reviews:130,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
        700
    ),

    tags:["camera","photo","video"],

    description:
    "High-quality digital camera for photography enthusiasts.",

    specifications:{
        Resolution:"24MP",
        Video:"4K",
        Lens:"Interchangeable"
    }
},
{
    id:21,
    name:"Gaming Mouse",
    category:"Gaming",
    price:55,
    rating:4.6,
    reviews:200,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1527814050087-3793815479db",
        500
    ),

    tags:["mouse","gaming","pc"],

    description:
    "High precision gaming mouse with customizable buttons.",

    specifications:{
        DPI:"16000",
        Connection:"USB",
        Buttons:"8"
    }
},


{
    id:22,
    name:"Plant Pot Decoration",
    category:"Home",
    price:22,
    rating:4.5,
    reviews:60,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1485955900006-10f4d324d411",
        500
    ),

    tags:["plant","decor","home"],

    description:
    "Beautiful indoor plant pot for home decoration.",

    specifications:{
        Material:"Ceramic",
        Usage:"Indoor",
        Style:"Modern"
    }
},


{
    id:23,
    name:"Premium Hoodie",
    category:"Fashion",
    price:65,
    rating:4.7,
    reviews:190,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7",
        500
    ),

    tags:["hoodie","clothing","winter"],

    description:
    "Comfortable premium hoodie for everyday wear.",

    specifications:{
        Material:"Cotton",
        Fit:"Regular",
        Season:"Winter"
    }
},


{
    id:24,
    name:"Stainless Steel Water Bottle",
    category:"Lifestyle",
    price:25,
    rating:4.8,
    reviews:300,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8",
        500
    ),

    tags:["bottle","fitness","travel"],

    description:
    "Reusable insulated water bottle for daily use.",

    specifications:{
        Material:"Steel",
        Capacity:"750ml",
        Insulated:"Yes"
    }
},


{
    id:25,
    name:"Office Chair",
    category:"Furniture",
    price:220,
    rating:4.6,
    reviews:75,

    image: optimizeImage(
        "https://images.unsplash.com/photo-1580480055273-228ff5388ef8",
        700
    ),

    tags:["chair","office","workspace"],

    description:
    "Ergonomic office chair designed for long working hours.",

    specifications:{
        Material:"Mesh",
        Adjustable:"Yes",
        Support:"Lumbar"
    }
}


];


export default products;