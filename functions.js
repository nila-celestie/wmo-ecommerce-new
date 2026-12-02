const electronicproduct = [
    {id:1.1 , title: "Mobile Phone", price: "23,500", description: "6 GB RAM , 128 GB ROM , Dimensity 7400-Turbo , Octa Core Processor , 2.6 GHz Clock Speed , 50MP + 2MP Rear Camera , 32MP Front Camera , 6.76 inch , 7200 mAh Battery", image: "images/product1.webp"},
    {id:1.2 , title: "Laptop", price: "50,000", description: "HP Chromebook (TouchScreen) MediaTek Kompanio 540 - (4 GB/128 GB SSD/Chrome OS) Chromebook 14a-nm0006MU Chromebook (14 inch, Gray, 1.35 kg)", image: "images/product2.webp"},
    {id:1.3 , title: "Charger", price: "300", description: "shopbucket 80 W SuperVOOC 7.3 A Wall Charger for Mobile with Detachable Cable (White, Cable Included),portable thing", image: "images/product3.webp"},
];
const clothproduct = [
    {id:2.1 , title: "T-Shirt", price: "300", description: "MIRGO Men Colorblock Polo Neck Pure Cotton Black, White T-Shirt , Sleeve:Half Sleeve , Fabric:Pure Cotton , Neck Type:Polo Neck , Pattern:Colorblock", image: "images/product4.webp"},
    {id:2.2 , title: "Jeans", price: "1,000", description: "Urbano Fashion Men Loose Fit Mid Rise Light Blue Jeans , Faded:Light Fade , Rise:Mid Rise , Distressed:Clean Look , Color:Light Blue , Fit:Loose Fit", image: "images/product5.webp"},
    {id:2.3 , title: "Jacket", price: "900", description: "Plus91 Men Colorblock Casual Jacket , Color:Multicolor , Fabric:Nylon , Pattern:Colorblock , Type:Casual Jacket", image: "images/product6.webp"},
];
const stationaryproduct = [
    {id:3.1 , title: "School Bag", price: "700", description: "NASHER MILES Large 45 L Laptop Backpack Cricket Backpack for Men & Women | 3 compartment/ Casual/ College Bag | 45L (Black)", image: "images/product7.webp"},
    {id:3.2 , title: "Pencil Box", price: "150", description: "GIYANSH Multifunctional Space Lock Compass Box for Kids Password Lock Compass Box BLACK Space Astronaut Art Plastic Pencil Box (Set of 1, Multicolor)", image: "images/product8.webp"},
    {id:3.3 , title: "Painting kit", price: "270", description: "MMTSWorld 150 pcs Painting Set Color Pencils with Portable Art Box-Drawing kit Markers Art", image: "images/product9.webp"},
];
const Accesoryproduct = [
    {id:4.1 , title: " Wrist Watch", price: "1,200", description: "Longbo Analog Watch  - For Men Stylish Trendy Water-Resistant Party-Wear Casual Decorative Dials", image: "images/product10.webp"},
    {id:4.2 , title: "Sunglasses", price: "800", description: "Eyewearlabs Polarized, UV Protection Wayfarer Sunglasses (54) (For Men & Women, Black),for all stylish looks", image: "images/product11.webp"},
    {id:4.3 , title: "Wallet", price: "800", description: "eXcorio Men Trendy, Travel, Casual Brown Genuine Leather Wallet (6 Card Slots),easy to carry", image: "images/product12.webp"},
];


function showproducts(productlist,productclass){
const productsContainer = document.querySelector(productclass);
productlist.forEach(product => {
    const productcard = document.createElement('div');
    productcard.classList.add('product-card');

    productcard.innerHTML = `
        <img src="${product.image}" alt="${product.title}" class="product-image">
        <h3 class="product-title">${product.title}</h3>
        <h3 class="product-price">${product.price}/-</h3>
        <button class="add-to-cart">Add to Cart</button>
        <button class="button-description">Description</button>
    `;
    productsContainer.appendChild(productcard);

    const descriptionButton = productcard.querySelector('.button-description');
    descriptionButton.addEventListener('click', () => showdesc(product));
});
}

showproducts(electronicproduct,'.electronics');
showproducts(clothproduct,'.clothes');
showproducts(stationaryproduct,'.stationeries');
showproducts(Accesoryproduct,'.accessories');


function showdesc(product) {
    const descriptionLayout = document.createElement('div');
    descriptionLayout.classList.add('description-layout');
    descriptionLayout.innerHTML = `
        <div class="description-content">
            <h2>Description</h2>
            <img src="${product.image}" alt="${product.title}" class="desc-image">
            <h3 class="desc-title">${product.title}</h3>
            <h3 class="desc-price">${product.price}/-</h3>
            <p class="product-description">${product.description}</p>
            <button class="desc-add-to-cart">Add to Cart</button>
            <i class="fa-solid fa-xmark"></i>
        </div>
        `;
        document.body.appendChild(descriptionLayout);
        const close = descriptionLayout.querySelector('.fa-xmark'); 
        close.addEventListener('click', () =>  descriptionLayout.remove('div'));
}
const searchbar = document.querySelector('.search-input');
searchbar.addEventListener('keydown',(text)=>{
    if(text.key=='Enter'){
        targetproduct=searchbar.value.toLowerCase().trim();
        searchproduct(targetproduct);
    }
}
)
function searchproduct(targetproduct){
    const allproducts = [...electronicproduct,...clothproduct,...stationaryproduct,...Accesoryproduct];
    const correctproduct = allproducts.find(product=> product.title.toLowerCase().trim().includes(targetproduct));
    if(correctproduct){
        showdesc(correctproduct);
    }
    else{
        alert("Product not found, this website is under developement, so kindly chech for other products. thank you!");
    }
}



            