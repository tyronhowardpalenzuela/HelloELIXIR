let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = localStorage.getItem("user");

/* USER UI */
function updateUserUI() {
    const display = document.getElementById("userDisplay");
    const loginBtn = document.getElementById("loginBtn");

    if(display && loginBtn){

        if(user){
            display.innerHTML = `
            Hi, ${user}<br>
            <a onclick="logout()">Log-out</a>`;
            loginBtn.style.display = "none";
        } 
        else{
            display.innerHTML = "";
            loginBtn.style.display = "block";
        }

    }
}

/* LOGIN MODAL */
function openLogin(){
    let modal = document.getElementById("loginModal");
    modal.style.display = "flex";
    setTimeout(()=> modal.classList.add("show"),10);
}

function closeLogin(){
    let modal = document.getElementById("loginModal");
    modal.classList.remove("show");
    setTimeout(()=> modal.style.display="none",300);
}

/* LOGIN */
async function login() {

    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if(!u || !p){
        alert("Fill all fields!");
        return;
    }

    let saved = JSON.parse(localStorage.getItem("account"));

    if(saved && saved.username === u && saved.password === p){

        localStorage.setItem("user", u);
        user = u;

        alert("Logged in!");

        closeLogin();
        updateUserUI();
    } 
    else{
        alert("Invalid login");
    }
}

/* REGISTER */
function register(){

    let u = document.getElementById("username").value;
    let p = document.getElementById("password").value;

    if(!u || !p){
        alert("Fill all fields!");
        return;
    }

    localStorage.setItem(
        "account",
        JSON.stringify({username:u,password:p})
    );

    alert("Registered!");
}

/* LOGOUT */
function logout(){

    localStorage.removeItem("user");

    user = null;

    updateUserUI();
}

/* SEARCH */
let searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

    let filter = this.value.toLowerCase();

    let cards = document.querySelectorAll(".card");

    cards.forEach(card=>{

        let text = card.innerText.toLowerCase();

        card.style.display =
        text.includes(filter) ? "block" : "none";

    });

});

}

/* FILTER CATEGORY */
function filterCategory(category){

    let cards = document.querySelectorAll(".card");

    cards.forEach(card=>{

        let cat = card.getAttribute("data-category");

        if(category==="all" || cat===category){
            card.style.display="block";
        }
        else{
            card.style.display="none";
        }

    });

    /* CHANGE WAVE COLOR */

    let waveColor = "#ffffff";

    if(category==="men") waveColor = "#4da6ff";

    if(category==="women") waveColor = "#ff66b2";

    if(category==="kids") waveColor = "#ffd84d";

    document.querySelectorAll(".wave-line").forEach(wave=>{

        wave.style.stroke = waveColor;

        wave.style.filter =
        `drop-shadow(0 0 6px ${waveColor})
         drop-shadow(0 0 12px ${waveColor})`;

    });

}

/* MOBILE MENU */
function toggleMenu(){

document.getElementById("navLinks")
.classList.toggle("active");

}

/* CLOSE MENU WHEN LINK CLICKED */
document.querySelectorAll(".nav-links a")
.forEach(link=>{

link.addEventListener("click",()=>{

document.getElementById("navLinks")
.classList.remove("active");

});

});

/* SMOOTH SCROLL */
document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

let target =
document.querySelector(
this.getAttribute("href")
);

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});

/* CART SYSTEM */

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

function addToCart(name,price){

let existing =
cart.find(item=>item.name===name);

if(existing){

existing.qty++;

}
else{

cart.push({
name,
price,
qty:1
});

}

saveCart();

updateCartUI();

}

function updateCartUI(){

let count =
cart.reduce(
(sum,item)=>sum+item.qty,
0
);

let cartCount =
document.getElementById("cartCount");

if(cartCount){
cartCount.innerText = count;
}

let items =
document.getElementById("cartItems");

if(!items) return;

items.innerHTML="";

let total = 0;

cart.forEach((item,index)=>{

let subtotal =
item.price * item.qty;

total += subtotal;

items.innerHTML +=`

<p>

${item.name}

<br>

₱${item.price.toLocaleString()}
x ${item.qty}

=

₱${subtotal.toLocaleString()}

<br>

<button onclick="changeQty(${index},1)">+</button>

<button onclick="changeQty(${index},-1)">-</button>

</p>

`;

});

let totalBox =
document.getElementById("total");

if(totalBox){
totalBox.innerText =
total.toLocaleString();
}

}

function changeQty(i,change){

cart[i].qty += change;

if(cart[i].qty<=0){

cart.splice(i,1);

}

saveCart();

updateCartUI();

}

/* OPEN CART */

function openCart(){

let modal =
document.getElementById("cartModal");

modal.style.display="flex";

setTimeout(
()=>modal.classList.add("show"),
10
);

updateCartUI();

}

function closeCart(){

let modal =
document.getElementById("cartModal");

modal.classList.remove("show");

setTimeout(
()=>modal.style.display="none",
300
);

}

/* CHECKOUT */

function checkout(){

if(!user){

alert("Please login first");

openLogin();

return;

}

if(cart.length===0){

alert("Cart is empty");

return;

}

let modal =
document.getElementById("checkoutModal");

modal.style.display="flex";

setTimeout(
()=>modal.classList.add("show"),
10
);

let box =
document.getElementById("checkoutItems");

box.innerHTML="";

let total=0;

cart.forEach((item,index)=>{

let subtotal =
item.price*item.qty;

total += subtotal;

box.innerHTML +=`

<p>

${item.name}

<br>

₱${item.price.toLocaleString()}
x ${item.qty}

=

₱${subtotal.toLocaleString()}

</p>

`;

});

document.getElementById(
"checkoutTotal"
).innerText =
total.toLocaleString();

}

function closeCheckout(){

let modal =
document.getElementById("checkoutModal");

modal.classList.remove("show");

setTimeout(
()=>modal.style.display="none",
300
);

}

/* PLACE ORDER */

function placeOrder(){

let name =
document.getElementById("name").value.trim();

let region =
document.getElementById("region").value;

let city =
document.getElementById("city").value.trim();

let barangay =
document.getElementById("barangay").value.trim();

let street =
document.getElementById("street").value.trim();

let phone =
document.getElementById("phone").value.trim();

let payment =
document.getElementById("payment").value;

let gcash =
document.getElementById("gcashNumber").value.trim();

let cardNumber =
document.getElementById("cardNumber").value.trim();

let cardName =
document.getElementById("cardName").value.trim();

let cardExpiry =
document.getElementById("cardExpiry").value.trim();

let cardCVV =
document.getElementById("cardCVV").value.trim();

/* VALIDATION */

if(!name||!region||!city||
!barangay||!street||
!phone||!payment){

alert("Complete all fields");

return;

}

if(payment==="gcash" && !gcash){

alert("Enter GCash number");

return;

}

if(payment==="card"){

if(!cardNumber||
!cardName||
!cardExpiry||
!cardCVV){

alert("Complete card details");

return;

}

}

/* SUCCESS */

let fullAddress =

`${street},
${barangay},
${city},
${region}`;

alert(

`Order successful!

Customer:
${name}

Address:
${fullAddress}

Payment:
${payment.toUpperCase()}

`

);

/* CLEAR */

cart=[];

saveCart();

updateCartUI();

closeCheckout();

}

/* PAYMENT SWITCH */

let paymentSelect =
document.getElementById("payment");

if(paymentSelect){

paymentSelect.addEventListener(
"change",
function(){

let gcashBox =
document.getElementById("gcashBox");

let cardBox =
document.getElementById("cardBox");

gcashBox.style.display="none";

cardBox.style.display="none";

if(this.value==="gcash"){

gcashBox.style.display="block";

}

if(this.value==="card"){

cardBox.style.display="block";

}

});

}

updateUserUI();
updateCartUI();