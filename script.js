// catch spinner id
const spinner = document.getElementById("spinner");
// catch all tree btn
const alltreebtn = document.getElementById("alltreesbtn")

// modal id
const treedetailsmodal = document.getElementById("tree-details-modal")
// total price
const totalPrice = document.getElementById("totalPrice")
// cart array
let cart = [];

// categories all btn fetch
const loadCatagories = async () =>{
    const res = await fetch('https://openapi.programming-hero.com/api/categories');
    const data = await res.json();
    displaylLoadCatagories(data.categories)
}

// categories all btn make
const displaylLoadCatagories = (catagories)=>{
    const btnContainer = document.getElementById('btn-container');
    
    catagories.forEach((catagorie) => {
        // console.log(catagorie)

        const btnDiv = document.createElement('button');
        btnDiv.className = "btn btn-outline w-full"
        btnDiv.textContent = catagorie.category_name;
        btnDiv.onclick = () => selectCategory(catagorie.id, btnDiv)
        btnContainer.appendChild(btnDiv)
    })
}

// select category function
const selectCategory = async (id, btn)=>{
    showloading();
    const allButtons = document.querySelectorAll("#alltreesbtn, #btn-container, button");
    allButtons.forEach((btn) => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    })

    btn.classList.add("btn-primary")
    btn.classList.remove("btn-outline")

    const res = await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    const data = await res.json();
    displayAllCard(data.plants)
    hideloading()

}

//all tree btn work
alltreebtn.addEventListener('click', ()=> {
    const allButtons = document.querySelectorAll("#alltreesbtn, #btn-container, button");
    allButtons.forEach((btn) => {
        btn.classList.remove("btn-primary");
        btn.classList.add("btn-outline");
    })

    alltreebtn.classList.add("btn-primary")
    alltreebtn.classList.remove("btn-outline")
    loadAllCards();
})


// show loading spinner function
const showloading = ()=>{
    spinner.classList.remove("hidden");
}
const hideloading = ()=>{
    spinner.classList.add("hidden");
}

// all cards fetch 
const loadAllCards = async() =>{
    showloading();
    const res = await fetch('https://openapi.programming-hero.com/api/plants');
    const data = await res.json();
    hideloading();
    displayAllCard(data.plants)
}

// all cards display function
const displayAllCard = (cards) => {
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = ''

    cards.forEach((card) => {
        const div = document.createElement('div')
        div.innerHTML = `
            <div class="card bg-base-100 shadow-sm">
                <!-- img -->
                <div><img onclick="openTreeModal(${card.id})" src="${card.image}" title="tree image" class="h-[186px] w-full object-cover" /></div>
                <div class="card-body">
                    <h2 class="card-title" onclick="openTreeModal(${card.id})">${card.name}</h2>
                    <p class="line-clamp-2">${card.description}</p>
                    <div class="card-actions justify-between mt-[15px]">
                        <div class="badge badge-soft badge-success">${card.category}</div>
                        <p class="text-[14px] font-semibold inline w-[50px]">$${card.price}</p>
                    </div>
                    <div class="card-actions mt-[15px]">
                        <button onclick="addToCart(${card.id}, '${card.name}', ${card.price})" class="btn w-full bg-[#15803D] text-white">Add to Cart</button>
                    </div>
                </div>
            </div>
        `
        cardContainer.appendChild(div)

    })
}




// open tree modal
const openTreeModal = async(treeId)=> {
    console.log(treeId)
    const res = await fetch(`https://openapi.programming-hero.com/api/plant/${treeId}`)
    const data = await res.json();
    const plantDetails = data.plants;
    console.log(plantDetails)
    treedetailsmodal.innerHTML = `
        <div class="modal-box">
            <!-- Modal Header with Close Button -->
            <div class="flex justify-between items-start mb-4">
                <h3 class="font-bold text-2xl text-green-700" id="modalTitle">${plantDetails.name}</h3>
                <button class="btn btn-sm btn-circle btn-ghost"
                    onclick="document.getElementById('tree-details-modal').close()">✕</button>
                </div>

            <!-- Modal Content -->
            <div class=" gap-6">
                <!-- Plant Image -->
                <img id="modalImage" src="${plantDetails.image}" alt="plant" class="w-full !h-[250px] object-cover rounded-lg mb-12">

                <!-- Plant Details -->
                <div class="">
                    <p class="text-sm text-gray-500 mb-2">
                        <span class="font-bold">Category:</span>
                        <span id="modalCategory" class="badge badge-primary">${plantDetails.category}</span>
                    </p>
                    <p class="text-sm text-gray-600 mb-4">
                        <span id="modalDescription">${plantDetails.description}</span>
                    </p>
                    <div class="flex items-baseline gap-2 mb-6">
                        <span class="text-3xl font-bold text-green-600">$<span id="modalPrice">${plantDetails.price}</span></span>
                    </div>
                </div>
            </div>
            <div class="modal-action">
                <form method="dialog">
                    <!-- if there is a button in form, it will close the modal -->
                    <button class="btn">Close</button>
                </form>
            </div>
        </div>
    `
    treedetailsmodal.showModal();
}

// add to cart
const addToCart = (id, name, price)=>{
    // console.log(id, name, price);
    const exsistingItem = cart.find((item) => item.id === id)
    if(exsistingItem){
        exsistingItem.quantity+=1;
    }else{
        cart.push({
            id,
            name,
            price,
            quantity: 1
        })
    }
    
    
    console.log(cart)
    addToCartShow();

}

// addtocart show function
const addToCartShow = ()=>{
    let total = 0;
    const emptyCart = document.getElementById('emptyCart');
    const cartContainer = document.getElementById("cartContainer");
    cartContainer.innerHTML = "";

    if(cart.length === 0){
        emptyCart.classList.remove('hidden');
        total.innerText = `$ ${0}`
        return;
    }
    emptyCart.classList.add('hidden')

    
    cart.forEach((item) => {
        total+= item.price * item.quantity
        const cartItem = document.createElement('div')
        cartItem.className = "shadow-sm rounded-md bg-gray-200 p-4 space-y-5 mt-3"
        cartItem.innerHTML = `
            <div class="flex justify-between">
                <div class="pb-4">
                    <h2>${item.name}</h2>
                    <p>$${item.price} × ${item.quantity}</p>
                </div>
                <button onclick="removeFormCart(${item.id})" class="btn btn-ghost">X</button>
            </div>
            <h2 class="text-right font-bold text-2xl">$${item.price * item.quantity}</h2>
        `
        cartContainer.append(cartItem);
    })
    totalPrice.innerText = `$ ${total}`
}

// remove form cart
const removeFormCart = (treeId)=> {
    const updateExistingItem = cart.filter((item) => item.id != treeId);
    cart = updateExistingItem
    addToCartShow();
}

loadAllCards();
loadCatagories()