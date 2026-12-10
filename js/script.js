const products = [
 {id:1,name:"Dew Drop Hydrating Serum",category:"Skincare",price:850,tag:"BESTSELLER",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",rating:4.8,description:"A lightweight hydrating serum for a fresh, dewy skincare routine."},
 {id:2,name:"Cloud Soft Face Cream",category:"Skincare",price:690,tag:"DAILY CARE",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80",rating:4.7,description:"A soft daily moisturiser to keep your skincare routine simple."},
 {id:3,name:"Rose Water Cleanser",category:"Skincare",price:520,tag:"GENTLE PICK",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",rating:4.6,description:"A gentle cleanser for an easy everyday face-care routine."},
 {id:4,name:"Sunday Bloom Midi Dress",category:"Dresses",price:1850,tag:"NEW ARRIVAL",image:"https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80",rating:4.9,description:"A graceful midi dress for brunch, outings and special little moments."},
 {id:5,name:"Petal Pink Day Dress",category:"Dresses",price:1590,tag:"LOVED",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80",rating:4.8,description:"A pretty everyday dress with a soft, feminine look."},
 {id:6,name:"Soft Steps Ballet Flats",category:"Shoes",price:1250,tag:"COMFY PICK",image:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80",rating:4.7,description:"Comfortable ballet flats that add a sweet touch to everyday outfits."},
 {id:7,name:"Everyday Chic Sneakers",category:"Shoes",price:2100,tag:"EVERYDAY",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",rating:4.6,description:"Casual sneakers made for relaxed days and easy styling."},
 {id:8,name:"Golden Petal Earrings",category:"Ornaments",price:750,tag:"LITTLE SPARKLE",image:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80",rating:4.9,description:"Delicate golden-tone earrings to finish your look with a little sparkle."},
 {id:9,name:"Dainty Pearl Necklace",category:"Ornaments",price:990,tag:"TIMELESS",image:"https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=700&q=80",rating:4.8,description:"A dainty necklace that pairs beautifully with everyday outfits."},
 {id:10,name:"Blush Glow Lip Balm",category:"Skincare",price:390,tag:"POCKET FAVOURITE",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",rating:4.7,description:"A handy lip balm for a simple touch of everyday care."},
 {id:11,name:"Classic Mini Shoulder Bag",category:"Ornaments",price:1450,tag:"STYLE NOTE",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",rating:4.6,description:"A classic mini bag to carry your little essentials in style."},
 {id:12,name:"Linen Weekend Shirt Dress",category:"Dresses",price:1750,tag:"EASY DAYS",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80",rating:4.8,description:"An easy-to-style shirt dress for relaxed everyday looks."}
];
const money = n => "৳" + n.toLocaleString("en-BD");
let cart = JSON.parse(localStorage.getItem("blushoraCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("blushoraWishlist") || "[]");
const productGrid = document.getElementById("productGrid");

function renderProducts(){
 const term=document.getElementById("searchInput").value.trim().toLowerCase();
 const category=document.getElementById("categoryFilter").value;
 const sort=document.getElementById("sortSelect").value;
 let list=products.filter(p=>(p.name.toLowerCase().includes(term)||p.category.toLowerCase().includes(term))&&(category==="All"||p.category===category));
 if(sort==="low") list.sort((a,b)=>a.price-b.price);
 if(sort==="high") list.sort((a,b)=>b.price-a.price);
 document.getElementById("resultCount").textContent=`Showing ${list.length} lovely ${list.length===1?"piece":"pieces"}`;
 productGrid.innerHTML=list.length?list.map(p=>`
  <article class="product-card">
   <div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span>
   <button class="wish-btn ${wishlist.includes(p.id)?"liked":""}" onclick="toggleWish(${p.id})" aria-label="Add ${p.name} to wishlist"><i data-lucide="heart"></i></button></div>
   <div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3>
   <div class="product-rating">★★★★★ <span>${p.rating}/5</span></div>
   <button class="details-btn" onclick="openDetails(${p.id})">View details</button>
   <div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">ADD TO BAG +</button></div></div>
  </article>`).join(""):`<div class="empty-products">No products found. Try another search or category.</div>`;
 if(window.lucide) lucide.createIcons();
}
function saveCart(){localStorage.setItem("blushoraCart",JSON.stringify(cart));renderCart()}
function addToCart(id){const found=cart.find(x=>x.id===id);if(found)found.qty++;else cart.push({id,qty:1});saveCart();showToast("Added to your lovely bag!")}
function changeQty(id,amount){const item=cart.find(x=>x.id===id);if(!item)return;item.qty+=amount;if(item.qty<=0)cart=cart.filter(x=>x.id!==id);saveCart()}
function removeItem(id){cart=cart.filter(x=>x.id!==id);saveCart()}
function toggleWish(id){wishlist.includes(id)?wishlist=wishlist.filter(x=>x!==id):wishlist.push(id);localStorage.setItem("blushoraWishlist",JSON.stringify(wishlist));renderProducts();renderWishlist()}
function renderWishlist(){
 const count=wishlist.length;
 const badge=document.getElementById("wishCount"); if(badge)badge.textContent=count; const headerWish=document.getElementById("headerWishCount"); if(headerWish)headerWish.textContent=count;
 const grid=document.getElementById("wishlistGrid"); if(!grid)return;
 const saved=products.filter(p=>wishlist.includes(p.id));
 grid.innerHTML=saved.length?saved.map(p=>`
  <article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">SAVED FOR LATER</span>
  <button class="wish-btn liked" onclick="toggleWish(${p.id})" aria-label="Remove ${p.name} from wishlist"><i data-lucide="heart"></i></button></div>
  <div class="product-info"><span class="product-category">${p.category}</span><h3 class="product-name">${p.name}</h3><div class="product-rating">★★★★★ <span>${p.rating}/5</span></div>
  <div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-btn" onclick="addToCart(${p.id})">ADD TO BAG +</button></div></div></article>`).join(""):`<div class="empty-products">Your wishlist is empty. Tap the heart on a product to save it here.</div>`;
 if(window.lucide)lucide.createIcons();
}
function openDetails(id){
 const p=products.find(x=>x.id===id);if(!p)return;
 document.getElementById("modalImage").src=p.image;
 document.getElementById("modalImage").alt=p.name;
 document.getElementById("modalCategory").textContent=p.category;
 document.getElementById("modalName").textContent=p.name;
 document.getElementById("modalRating").textContent=`★★★★★  ${p.rating}/5`;
 document.getElementById("modalPrice").textContent=money(p.price);
 document.getElementById("modalDescription").textContent=p.description;
 document.getElementById("modalAdd").onclick=()=>{addToCart(p.id);closeDetails()};
 const modal=document.getElementById("productModal");modal.classList.add("show");modal.setAttribute("aria-hidden","false");
}
function closeDetails(){const modal=document.getElementById("productModal");modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}
function totals(){const count=cart.reduce((s,x)=>s+x.qty,0);const subtotal=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const delivery=count?80:0;return{count,subtotal,delivery,total:subtotal+delivery}}
function renderCart(){
 const t=totals();
 document.getElementById("navCount").textContent=t.count;document.getElementById("actionCount").textContent=t.count;
 document.getElementById("summaryItems").textContent=t.count;document.getElementById("subtotal").textContent=money(t.subtotal);document.getElementById("delivery").textContent=money(t.delivery);document.getElementById("cartTotal").textContent=money(t.total);
 const box=document.getElementById("cartItems");
 if(!cart.length){box.innerHTML=`<div class="empty-state"><i data-lucide="shopping-bag"></i><h3>Your bag is waiting</h3><p>Add something lovely from our collection.</p><a class="btn btn-outline" href="#products">Explore products</a></div>`}
 else{box.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><small>${p.category}</small><div class="cart-item-price">${money(p.price)}</div><div class="quantity-control"><button onclick="changeQty(${p.id},-1)" aria-label="Decrease quantity">−</button><span>${item.qty}</span><button onclick="changeQty(${p.id},1)" aria-label="Increase quantity">+</button></div></div><div><strong>${money(p.price*item.qty)}</strong><br><button class="remove-btn" onclick="removeItem(${p.id})">REMOVE</button></div></div>`}).join("")}
 document.getElementById("checkoutItems").innerHTML=cart.length?cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<div class="checkout-mini"><span>${p.name} × ${item.qty}</span><strong>${money(p.price*item.qty)}</strong></div>`}).join(""):`<p class="muted">Your selected items will appear here.</p>`;
 document.getElementById("checkoutSubtotal").textContent=money(t.subtotal);document.getElementById("checkoutDelivery").textContent=money(t.delivery);document.getElementById("checkoutTotal").textContent=money(t.total);
 if(window.lucide)lucide.createIcons();
}
function showToast(message){let toast=document.getElementById("toast");if(!toast){toast=document.createElement("div");toast.id="toast";toast.style.cssText="position:fixed;bottom:25px;left:50%;transform:translateX(-50%);background:#392832;color:white;padding:13px 20px;font:11px DM Sans,sans-serif;z-index:99;box-shadow:0 8px 25px #0002";document.body.appendChild(toast)}toast.textContent=message;toast.style.opacity="1";clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.style.opacity="0",1800)}
document.getElementById("searchInput").addEventListener("input",renderProducts);
document.getElementById("categoryFilter").addEventListener("change",renderProducts);
document.getElementById("sortSelect").addEventListener("change",renderProducts);
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("categoryFilter").value=btn.dataset.category;renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})}));
document.getElementById("themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");localStorage.setItem("blushoraTheme",dark?"dark":"light");document.getElementById("themeToggle").innerHTML=dark?'<i data-lucide="sun"></i>':'<i data-lucide="moon"></i>';lucide.createIcons()});
if(localStorage.getItem("blushoraTheme")==="dark"){document.body.classList.add("dark");document.getElementById("themeToggle").innerHTML='<i data-lucide="sun"></i>'}
document.getElementById("checkoutForm").addEventListener("submit",e=>{
 e.preventDefault();const msg=document.getElementById("orderMessage");
 if(!cart.length){msg.style.color="#bd7188";msg.textContent="Your bag is empty. Please add a product before placing an order.";return}
 if(!e.target.reportValidity())return;
 const orderId="BL"+Math.floor(100000+Math.random()*900000);
 msg.style.color="#548268";msg.textContent=`Thank you, ${document.getElementById("fullName").value.trim()}! Your demo order ${orderId} has been placed. Total: ${money(totals().total)}.`;
 cart=[];saveCart();e.target.reset();
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
document.getElementById("modalClose").addEventListener("click",closeDetails);
document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")closeDetails()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetails()});
renderProducts();renderCart();renderWishlist();


// Rotating promotional banner: automatically changes image and supports arrows/dots.
const promoSlides = [...document.querySelectorAll('.promo-slide')];
const promoDots = [...document.querySelectorAll('#promoDots button')];
let promoIndex = 0;
let promoTimer;
function showPromo(index){
 if(!promoSlides.length) return;
 promoIndex = (index + promoSlides.length) % promoSlides.length;
 promoSlides.forEach((slide,i)=>slide.classList.toggle('active',i===promoIndex));
 promoDots.forEach((dot,i)=>dot.classList.toggle('active',i===promoIndex));
}
function startPromoTimer(){clearInterval(promoTimer);promoTimer=setInterval(()=>showPromo(promoIndex+1),4500)}
document.getElementById('promoPrev')?.addEventListener('click',()=>{showPromo(promoIndex-1);startPromoTimer()});
document.getElementById('promoNext')?.addEventListener('click',()=>{showPromo(promoIndex+1);startPromoTimer()});
promoDots.forEach((dot,i)=>dot.addEventListener('click',()=>{showPromo(i);startPromoTimer()}));
document.querySelectorAll('[data-nav-category],[data-promo-category]').forEach(link=>link.addEventListener('click',()=>{
 const category=link.dataset.navCategory||link.dataset.promoCategory;
 document.getElementById('categoryFilter').value=category;
 renderProducts();
}));
startPromoTimer();

// Header search mirrors the product search field.
const headerSearch=document.getElementById('headerSearch');
const productSearch=document.getElementById('searchInput');
function runHeaderSearch(){if(!headerSearch||!productSearch)return;productSearch.value=headerSearch.value;renderProducts();document.getElementById('products').scrollIntoView({behavior:'smooth'});}
headerSearch?.addEventListener('input',()=>{if(productSearch){productSearch.value=headerSearch.value;renderProducts();}});
document.getElementById('headerSearchBtn')?.addEventListener('click',runHeaderSearch);
headerSearch?.addEventListener('keydown',e=>{if(e.key==='Enter')runHeaderSearch();});
