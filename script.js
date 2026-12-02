// CART KO LOCALSTORAGE ME SAVE KARNA
let cart = JSON.parse(localStorage.getItem('tastyCart')) || [];

// PAGE LOAD HOTE HI CART COUNT UPDATE KARO
updateCartCount();

// ADD TO CART - menu.html se call hota hai
function addToCart(name, price){
  cart.push({name: name, price: price});
  localStorage.setItem('tastyCart', JSON.stringify(cart));
  updateCartCount();
  alert(name + " Cart me add ho gaya! ✅");
}

// HEADER ME CART COUNT DIKHANA
function updateCartCount(){
  let countEl = document.getElementById('cartCount');
  if(countEl){
    countEl.innerText = cart.length;
  }
}

// CART PAGE - cart.html me items dikhana
function showCart(){
  let box = document.getElementById('cartItems');
  let totalEl = document.getElementById('cartTotal');
  if(!box) return;

  if(cart.length === 0){
    box.innerHTML = "<p>Cart khaali hai. Pehle Menu se kuch order karo.</p>";
    if(totalEl) totalEl.innerText = "Rs 0";
    return;
  }

  let html = "<table><tr><th>Item</th><th>Price</th><th>Action</th></tr>";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    html += `<tr>
      <td>${item.name}</td>
      <td>Rs ${item.price}</td>
      <td><button class="btn" onclick="removeItem(${index})" style="background:#e53935;padding:5px 10px">Remove</button></td>
    </tr>`;
  });
  html += "</table>";
  box.innerHTML = html;
  if(totalEl) totalEl.innerText = "Rs " + total;
}

// CART SE ITEM HATANA
function removeItem(index){
  cart.splice(index, 1);
  localStorage.setItem('tastyCart', JSON.stringify(cart));
  updateCartCount();
  showCart();
}

// CART CLEAR KARNA
function clearCart(){
  cart = [];
  localStorage.removeItem('tastyCart');
  updateCartCount();
  showCart();
}

// MENU FILTER - menu.html me All / Starter / Main etc.
function filterMenu(cat){
  let cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    if(cat === 'all' || card.getAttribute('data-cat') === cat){
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// PAYMENT PAGE - payment.html me summary dikhana
function showPayment(){
  let box = document.getElementById('payItems');
  let totalEl = document.getElementById('payTotal');
  if(!box) return;

  if(cart.length === 0){
    box.innerHTML = "<p>Cart khaali hai.</p>";
    if(totalEl) totalEl.innerText = "Rs 0";
    return;
  }

  let html = "";
  let total = 0;
  cart.forEach(item => {
    total += item.price;
    html += `<p>${item.name} - Rs ${item.price}</p>`;
  });
  box.innerHTML = html;
  if(totalEl) totalEl.innerText = "Rs " + total;
}

// UPI PAYMENT CONFIRM - payment.html
function confirmPayment(){
  let utr = document.getElementById('utr').value;
  let msg = document.getElementById('payMsg');
  if(utr === "" || utr.length < 10){
    alert("Sahi UTR daalo - kam se kam 10 digit ka hota hai");
    return;
  }
  // PAYMENT HO GAYA TO CART CLEAR
  cart = [];
  localStorage.removeItem('tastyCart');
  updateCartCount();
  msg.innerText = "Payment Successful! ✅ Order mil gaya. UTR: " + utr;
  alert("Payment Successful! TastyBite ka order confirm ho gaya 🎉");
}

// LOGIN - login.html
function doLogin(){
  let email = document.getElementById('loginEmail').value;
  let pass = document.getElementById('loginPass').value;
  if(email === "" || pass === ""){
    alert("Email aur Password dono bharo");
    return;
  }
  localStorage.setItem('tastyUser', email);
  alert("Login Successful! Welcome " + email);
  window.location.href = "index.html";
}

// SIGNUP - login.html
function doSignup(){
  let name = document.getElementById('signupName').value;
  let email = document.getElementById('signupEmail').value;
  let pass = document.getElementById('signupPass').value;
  if(name === "" || email === "" || pass === ""){
    alert("Sab kuch bharo");
    return;
  }
  alert("Account ban gaya! Ab Login karo ✅");
}

// CONTACT FORM - contact.html
function sendContact(){
  let name = document.getElementById('cName').value;
  let msg = document.getElementById('cMsg').value;
  if(name === "" || msg === ""){
    alert("Naam aur Message bharo");
    return;
  }
  alert("Message bhej diya! Hum jaldi reply karenge 🙏");
  document.getElementById('cName').value = "";
  document.getElementById('cMsg').value = "";
}

// ADMIN LOGIN - admin.html
function adminLogin(){
  let pass = document.getElementById('adminPass').value;
  if(pass === "admin123"){
    document.getElementById('adminLoginBox').style.display = "none";
    document.getElementById('adminPanel').style.display = "block";
    showAdminOrders();
  } else {
    alert("Galat Password! Hint: admin123");
  }
}

function showAdminOrders(){
  let box = document.getElementById('adminOrders');
  if(!box) return;
  if(cart.length === 0){
    box.innerHTML = "<p>Abhi koi order nahi hai.</p>";
    return;
  }
  let html = "";
  cart.forEach(item => {
    html += `<p>${item.name} - Rs ${item.price}</p>`;
  });
  box.innerHTML = html;
}