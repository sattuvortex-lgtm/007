// Configure Supabase using SETUP.md. Never place a service_role/secret key in this file.
const SUPABASE_URL="https://ejrbjryhjllexmhmrqiw.supabase.co";
const SUPABASE_KEY="sb_publishable_5F7VOK9jCKcaaHcLZipMjg_7IqG9E4_";
const OWNER_EMAIL="sattuvortex@gmail.com";
const WA_NUMBER="919236909710";
let db=null,user=null,selectedProduct=null;
const $=id=>document.getElementById(id);
const demo=[
 {id:"d1",name:"Classic Photo Frame",category:"photo",price:170,description:"A simple, timeless frame for your favourite photo.",image_url:"https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=850&q=85"},
 {id:"d2",name:"Wedding Memories Frame",category:"wedding",price:200,description:"Preserve your special day in a custom keepsake.",image_url:"https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=850&q=85"},
 {id:"d3",name:"Magazine Cover Frame",category:"magazine",price:200,description:"A magazine-inspired personalised photo design.",image_url:"https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=850&q=85"},
 {id:"d4",name:"Anime Wall Poster",category:"anime",price:170,description:"A statement poster for your favourite space.",image_url:"https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=850&q=85"},
 {id:"d5",name:"Botanical Wall Poster",category:"poster",price:170,description:"A soft aesthetic print for your room decor.",image_url:"https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=850&q=85"},
 {id:"d6",name:"Personalised Gift Frame",category:"custom",price:200,description:"Made around your photo, name or special date.",image_url:"https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=850&q=85"}
];
let products=[...demo];
const labels={photo:"Photo frames",wedding:"Wedding",magazine:"Magazine",anime:"Anime",poster:"Wall posters",custom:"Customised"};
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(cat="all"){
 const grid=$("productGrid");grid.innerHTML="";
 const list=products.filter(p=>cat==="all"||p.category===cat);
 $("empty").style.display=list.length?"none":"block";
 list.forEach((p,i)=>{
  const el=document.createElement("article");el.className="product-card";el.style.animationDelay=(i*.07)+"s";
  el.innerHTML=`<img class="product-image" src="${esc(p.image_url)}" alt="${esc(p.name)}" loading="lazy"><div class="product-meta"><span class="product-category">${esc(labels[p.category]||p.category)}</span><h3>${esc(p.name)}</h3><p>${esc(p.description)}</p><div class="product-bottom"><span class="product-price">₹${Number(p.price)||0}</span><button class="order-btn">Order on WhatsApp ↗</button></div></div>`;
  el.querySelector("button").onclick=()=>openOrder(p);grid.appendChild(el);
 });
}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.category)});
$("year").textContent=new Date().getFullYear();
function openModal(id){$(id).classList.add("show")}function closeModal(id){$(id).classList.remove("show")}
$("ownerOpen").onclick=()=>openModal("loginModal");$("loginClose").onclick=()=>closeModal("loginModal");$("orderClose").onclick=()=>closeModal("orderModal");
$("loginModal").onclick=e=>{if(e.target===$("loginModal"))closeModal("loginModal")};$("orderModal").onclick=e=>{if(e.target===$("orderModal"))closeModal("orderModal")};
function openOrder(p){selectedProduct=p;$("orderProduct").textContent=`${p.name} · ₹${p.price}`;openModal("orderModal")}
$("sendOrder").onclick=()=>{
 if(!selectedProduct)return;
 const name=$("buyerName").value.trim(),phone=$("buyerPhone").value.trim(),address=$("buyerAddress").value.trim(),qty=Math.max(1,Number($("buyerQty").value)||1);
 if(!name||!phone||!address){alert("Please enter your name, phone number and delivery address.");return;}
 const msg=`Hello Capture Studio Mau! I want to order:%0AProduct: ${encodeURIComponent(selectedProduct.name)}%0ACategory: ${encodeURIComponent(labels[selectedProduct.category]||selectedProduct.category)}%0APrice: INR ${encodeURIComponent(selectedProduct.price)}%0AQuantity: ${qty}%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ADelivery address: ${encodeURIComponent(address)}`;
 window.open(`https://wa.me/${WA_NUMBER}?text=${msg}`,"_blank","noopener");closeModal("orderModal");
};
async function loadProducts(){if(!db)return;const {data,error}=await db.from("products").select("*").eq("active",true).order("created_at",{ascending:false});if(!error&&data){products=[...data,...demo];render();}}
async function updateAdmin(){if(!db)return;const {data}=await db.from("products").select("id,name,price").order("created_at",{ascending:false});$("adminList").innerHTML=(data||[]).map(p=>`<div class="admin-row"><span>${esc(p.name)} · ₹${esc(p.price)}</span><button class="delete-btn" data-id="${esc(p.id)}">Delete</button></div>`).join("");$("adminList").querySelectorAll("button").forEach(b=>b.onclick=()=>deleteProduct(b.dataset.id));}
async function deleteProduct(id){if(!confirm("Delete this product?"))return;const {error}=await db.from("products").delete().eq("id",id);$("adminMsg").textContent=error?error.message:"Product deleted.";await loadProducts();await updateAdmin();}
$("loginBtn").onclick=async()=>{
 const email=$("ownerEmail").value.trim().toLowerCase(),password=$("ownerPassword").value;
 if(email!==OWNER_EMAIL){$("loginMsg").textContent="This email is not authorised.";return;}
 if(!db){$("loginMsg").textContent="Connect Supabase first. Follow SETUP.md.";return;}
 const {data,error}=await db.auth.signInWithPassword({email,password});
 if(error){$("loginMsg").textContent=error.message;return;}
 if(data.user.email?.toLowerCase()!==OWNER_EMAIL){await db.auth.signOut();$("loginMsg").textContent="Not authorised.";return;}
 user=data.user;closeModal("loginModal");$("admin").classList.add("show");await updateAdmin();$("admin").scrollIntoView({behavior:"smooth"});
};
$("logout").onclick=async()=>{if(db)await db.auth.signOut();user=null;$("admin").classList.remove("show")};
$("addProduct").onclick=async()=>{
 const msg=$("adminMsg");msg.textContent="";
 if(!db||!user){msg.textContent="Please sign in after connecting Supabase.";return;}
 const name=$("newName").value.trim(),price=Number($("newPrice").value),category=$("newCategory").value,desc=$("newDesc").value.trim(),file=$("newImage").files[0];
 if(!name||!price||!file){msg.textContent="Add a product name, price and photo.";return;}
 const ext=(file.name.split(".").pop()||"jpg").toLowerCase(),path=`${user.id}/${crypto.randomUUID()}.${ext}`;
 const upload=await db.storage.from("product-photos").upload(path,file);
 if(upload.error){msg.textContent=upload.error.message;return;}
 const {data:pub}=db.storage.from("product-photos").getPublicUrl(path);
 const {error}=await db.from("products").insert({name,price,category,description:desc,image_url:pub.publicUrl,active:true,owner_id:user.id});
 if(error){msg.textContent=error.message;return;}
 ["newName","newPrice","newDesc","newImage"].forEach(id=>$(id).value="");msg.textContent="Product added.";await loadProducts();await updateAdmin();
};
if(window.supabase&&SUPABASE_URL.startsWith("https://")&&!SUPABASE_KEY.startsWith("PASTE_")){
 db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
 db.auth.onAuthStateChange(async(_event,session)=>{if(session?.user?.email?.toLowerCase()===OWNER_EMAIL){user=session.user;$("admin").classList.add("show");await updateAdmin();}});
 loadProducts();
}
render();
