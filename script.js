const products = [
 {id:1,name:'Minimal keten gömlek',category:'Moda',price:899,tag:'ÇOK SATAN',image:'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?auto=format&fit=crop&w=700&q=80'},
 {id:2,name:'Günlük omuz çantası',category:'Aksesuar',price:1249,tag:'YENİ',image:'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80'},
 {id:3,name:'Seramik kahve seti',category:'Yaşam',price:549,tag:'',image:'https://images.unsplash.com/photo-1514228742587-6b1558faba7?auto=format&fit=crop&w=700&q=80'},
 {id:4,name:'Zamansız güneş gözlüğü',category:'Aksesuar',price:699,tag:'FAVORİ',image:'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80'},
 {id:5,name:'Rahat kesim sweatshirt',category:'Moda',price:1099,tag:'',image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80'},
 {id:6,name:'Doğal dokulu vazo',category:'Yaşam',price:429,tag:'',image:'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=700&q=80'},
 {id:7,name:'Deri kartlık',category:'Aksesuar',price:399,tag:'',image:'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80'},
 {id:8,name:'Klasik beyaz sneaker',category:'Moda',price:1499,tag:'YENİ',image:'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80'}
];
let cart = [];
const grid=document.getElementById('productGrid');
const money=n=>n.toLocaleString('tr-TR')+' TL';
function renderProducts(list=products){grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=700&q=80'">${p.tag?`<span class="tag">${p.tag}</span>`:''}<button class="add-btn" aria-label="${p.name} sepete ekle" data-add="${p.id}">+</button></div><div class="product-info"><small>${p.category}</small><h3>${p.name}</h3><span class="price">${money(p.price)}</span></div></article>`).join('')}
renderProducts();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('.filter.active').classList.remove('active');btn.classList.add('active');renderProducts(btn.dataset.category==='Tümü'?products:products.filter(p=>p.category===btn.dataset.category))}));
grid.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));const item=cart.find(x=>x.id===p.id);item?item.qty++:cart.push({...p,qty:1});renderCart();showToast();});
function renderCart(){document.getElementById('cartCount').textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById('cartTotal').textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));document.getElementById('cartItems').innerHTML=cart.length?cart.map(p=>`<div class="cart-row"><img src="${p.image}" alt=""><div class="cart-row-info"><b>${p.name}</b><small>${p.qty} adet · ${money(p.price*p.qty)}</small><br><button class="remove-item" data-remove="${p.id}">Ürünü kaldır</button></div></div>`).join(''):'<p class="empty-cart">Sepetinde henüz ürün yok.</p>'}
document.getElementById('cartItems').addEventListener('click',e=>{const b=e.target.closest('[data-remove]');if(b){cart=cart.filter(p=>p.id!==Number(b.dataset.remove));renderCart()}});
const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('overlay');
function openCart(){drawer.classList.add('open');overlay.classList.add('show')}function closeCart(){drawer.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('cartToggle').onclick=openCart;document.getElementById('closeCart').onclick=closeCart;overlay.onclick=closeCart;
document.getElementById('checkoutBtn').onclick=()=>alert(cart.length?'Bu örnek sitede gerçek ödeme işlemi bulunmuyor.':'Sepetiniz boş.');
const toast=document.getElementById('toast');let toastTimer;function showToast(){toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800)}
const searchPanel=document.getElementById('searchPanel');document.getElementById('searchToggle').onclick=()=>searchPanel.classList.add('open');document.getElementById('closeSearch').onclick=()=>searchPanel.classList.remove('open');document.getElementById('searchInput').addEventListener('input',e=>renderProducts(products.filter(p=>(p.name+' '+p.category).toLocaleLowerCase('tr').includes(e.target.value.toLocaleLowerCase('tr')))));
document.getElementById('menuToggle').onclick=()=>document.querySelector('.main-nav').classList.toggle('show');
