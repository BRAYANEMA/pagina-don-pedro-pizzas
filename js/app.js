/* ===== Datos del negocio: edita aquí ===== */
const CONFIG = {
  supabaseUrl: "https://ngsqucbzvuxskurwjksw.supabase.co",
  supabaseAnonKey: "sb_publishable_p9UZIkFRcxWeOKGAMMW8Wg_pPwaf48q",
  phone: "573001234567",            // WhatsApp ficticio con código de país, sin + ni espacios
  phoneDisplay: "300 123 4567",
  address: "Calle 123 #45-67, Barrio Ejemplo",
  city: "Ciudad Ejemplo, Departamento Ejemplo, Colombia",
  hours: "Todos los días, 12:00 m a 10:00 p. m.",
  delivery: 4000
};

const SIZES = [
  {k:"Personal", d:"25 cm · 4 porc."},
  {k:"Mediana",  d:"32 cm · 8 porc."},
  {k:"Familiar", d:"40 cm · 10 porc."}
];
const CATS = ["Clásicas","Especiales","Vegetarianas","Bebidas","Adicionales"];
const MENU = [
  {id:"margarita",c:0,n:"Margarita",d:"Salsa de tomate, mozzarella y albahaca fresca.",t:["tomato","basil"],image:"photo-1571407970349-bc81e7e96d47",p:[18000,32000,46000]},
  {id:"pepperoni",c:0,n:"Pepperoni",d:"Mozzarella y abundante pepperoni crocante en los bordes.",t:["pep"],image:"photo-1513104890138-7c749659a591",p:[20000,35000,50000]},
  {id:"hawaiana",c:0,n:"Hawaiana",d:"Jamón, piña dulce y mozzarella.",t:["ham","pine"],image:"photo-1604382354936-07c5d9983bd3",p:[21000,36000,52000]},
  {id:"jamonqueso",c:0,n:"Jamón y queso",d:"La favorita de los niños: jamón de cerdo y doble queso.",t:["ham"],image:"photo-1579751626657-72bc17010498",p:[19000,33000,48000]},
  {id:"napolitana",c:0,n:"Napolitana",d:"Tomate en rodajas, ajo, orégano y aceitunas.",t:["tomato","olive"],image:"photo-1571407970349-bc81e7e96d47",p:[20000,34000,49000]},
  {id:"donpedro",c:1,n:"Don Pedro",d:"La de la casa: carne molida, pollo, tocineta, maíz tierno y pimentón.",t:["bacon","chicken","corn","pepper"],image:"photo-1513104890138-7c749659a591",p:[26000,44000,64000]},
  {id:"carnes",c:1,n:"Carnes",d:"Pepperoni, jamón, salchichón y tocineta.",t:["pep","ham","bacon"],image:"photo-1604382354936-07c5d9983bd3",p:[25000,42000,62000]},
  {id:"pollochamp",c:1,n:"Pollo y champiñones",d:"Pollo desmechado, champiñones salteados y mozzarella.",t:["chicken","mush"],image:"photo-1579751626657-72bc17010498",p:[23000,39000,56000]},
  {id:"bbq",c:1,n:"BBQ pollo",d:"Salsa BBQ ahumada, pollo, tocineta y cebolla.",t:["chicken","bacon","pepper"],image:"photo-1513104890138-7c749659a591",p:[24000,40000,58000]},
  {id:"cuatroq",c:1,n:"Cuatro quesos",d:"Mozzarella, parmesano, queso azul y queso crema.",t:["cheese"],image:"photo-1571407970349-bc81e7e96d47",p:[24000,40000,58000]},
  {id:"vegetariana",c:2,n:"Vegetariana",d:"Pimentón, champiñones, maíz, aceitunas y tomate.",t:["pepper","mush","corn","olive"],image:"photo-1604382354936-07c5d9983bd3",p:[21000,36000,52000]},
  {id:"caprese",c:2,n:"Caprese",d:"Tomate fresco, mozzarella y hojas de albahaca.",t:["tomato","basil"],image:"photo-1579751626657-72bc17010498",p:[22000,37000,54000]},
  {id:"champi",c:2,n:"Champiñones",d:"Champiñones frescos, ajo y mozzarella.",t:["mush"],image:"photo-1571407970349-bc81e7e96d47",p:[21000,36000,52000]},
  {id:"gas400",c:3,n:"Gaseosa 400 ml",d:"Cola, naranja o limón. Dinos el sabor en las notas.",icon:"drink",p:4500},
  {id:"gas15",c:3,n:"Gaseosa 1,5 L",d:"Para compartir. Dinos el sabor en las notas.",icon:"drink",p:9000},
  {id:"jugo",c:3,n:"Jugo natural",d:"Mora, lulo o maracuyá, en agua o en leche.",icon:"drink",p:6500},
  {id:"limonada",c:3,n:"Limonada natural",d:"Limón recién exprimido con hielo.",icon:"drink",p:6000},
  {id:"agua",c:3,n:"Agua",d:"Botella de 600 ml.",icon:"drink",p:3500},
  {id:"panajo",c:4,n:"Pan de ajo",d:"Cuatro porciones con mantequilla de ajo y queso gratinado.",icon:"bread",p:9000},
  {id:"palitos",c:4,n:"Palitos de queso",d:"Ocho palitos de masa rellenos de queso, con salsa.",icon:"bread",p:12000},
  {id:"extraq",c:4,n:"Queso extra",d:"Porción adicional de mozzarella para tu pizza.",icon:"bread",p:5000},
  {id:"salsa",c:4,n:"Salsa de ajo",d:"Vasito de 60 ml.",icon:"bread",p:2000}
];

/* ===== Utilidades ===== */
const $ = (s,r=document)=>r.querySelector(s);
const cop = n => new Intl.NumberFormat("es-CO",{style:"currency",currency:"COP",maximumFractionDigits:0}).format(n);
const waBase = "https://wa.me/"+CONFIG.phone;
const waLink = txt => waBase+"?text="+encodeURIComponent(txt);
const supabaseConfigured = window.supabase && /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(CONFIG.supabaseUrl) && CONFIG.supabaseAnonKey.length>20 && !CONFIG.supabaseAnonKey.startsWith("TU_");
const db = supabaseConfigured ? window.supabase.createClient(CONFIG.supabaseUrl,CONFIG.supabaseAnonKey) : null;
let currentUser=null,currentProfile=null,isSignUp=false;
const ORDER_STATUSES={recibido:"Recibido",en_preparacion:"En preparación",en_camino:"En camino",listo:"Listo para recoger",entregado:"Entregado",cancelado:"Cancelado"};
const escapeHTML=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

function iconSVG(kind){
  if(kind==="drink") return `<svg viewBox="0 0 120 120" aria-hidden="true"><path d="M36 30 h48 l-6 70 a6 6 0 0 1 -6 5 h-24 a6 6 0 0 1 -6 -5 z" fill="#E7B84A" opacity=".9"/><path d="M38 44 h44" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><path d="M70 30 L80 8" stroke="#B3261E" stroke-width="5" stroke-linecap="round"/></svg>`;
  return `<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="14" y="40" width="92" height="40" rx="20" fill="#D49A4B"/><path d="M34 40 v40 M54 40 v40 M74 40 v40 M94 40 v40" stroke="#8A4B1E" stroke-opacity=".35" stroke-width="3"/><circle cx="60" cy="60" r="5" fill="#3F7D3A"/></svg>`;
}

/* ===== Menú ===== */
const sel = {};   // tamaño elegido por producto
let cat = 0;
function priceOf(it,s){return Array.isArray(it.p)?it.p[s]:it.p}
function renderTabs(){
  $("#tabs").innerHTML = CATS.map((c,i)=>`<button role="tab" type="button" data-cat="${i}" aria-selected="${i===cat}">${c}</button>`).join("");
}
function renderGrid(){
  $("#grid").innerHTML = MENU.filter(m=>m.c===cat).map((m,idx)=>{
    const isPizza=Array.isArray(m.p); const s=sel[m.id]??0;
    const sizes=isPizza?`<div class="sizes" role="radiogroup" aria-label="Tamaño de ${m.n}">${SIZES.map((z,i)=>`<label><input type="radio" name="sz-${m.id}" value="${i}" data-id="${m.id}" ${i===s?"checked":""}><span>${z.k}<small>${z.d}</small></span></label>`).join("")}</div>`:"";
    const pic=isPizza?`<img src="https://images.unsplash.com/${m.image}?auto=format&amp;fit=crop&amp;w=720&amp;q=82" alt="${m.n} recién preparada" loading="lazy" decoding="async">`:iconSVG(m.icon);
    return `<article class="card"><div class="pic">${pic}</div><h3>${m.n}</h3><p class="d">${m.d}</p>${sizes}<div class="buy"><span class="price" id="pr-${m.id}">${cop(priceOf(m,s))}</span><button class="btn small" type="button" data-add="${m.id}">Agregar</button></div></article>`;
  }).join("");
}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(!b)return;cat=+b.dataset.cat;renderTabs();renderGrid()});
$("#grid").addEventListener("change",e=>{
  const i=e.target.closest("input[data-id]");if(!i)return;
  const it=MENU.find(m=>m.id===i.dataset.id);sel[it.id]=+i.value;
  $("#pr-"+it.id).textContent=cop(priceOf(it,sel[it.id]));
});
$("#grid").addEventListener("click",e=>{
  const b=e.target.closest("[data-add]");if(!b)return;
  const it=MENU.find(m=>m.id===b.dataset.add);
  const s=Array.isArray(it.p)?(sel[it.id]??0):-1;
  addToCart(it.id,s);
  toast(it.n+(s>=0?" ("+SIZES[s].k+")":"")+" agregado");
});

/* ===== Carrito ===== */
let cart=[];
try{cart=JSON.parse(localStorage.getItem("dpp-cart")||"[]").filter(l=>MENU.some(m=>m.id===l.id))}catch(_){cart=[]}
const save=()=>{try{localStorage.setItem("dpp-cart",JSON.stringify(cart))}catch(_){}};
function addToCart(id,s){
  const l=cart.find(x=>x.id===id&&x.s===s);
  if(l)l.q++;else cart.push({id,s,q:1});
  save();renderCart();
}
const lineInfo=l=>{const it=MENU.find(m=>m.id===l.id);return{it,name:it.n+(l.s>=0?" ("+SIZES[l.s].k+")":""),unit:priceOf(it,l.s>=0?l.s:0)}};
function totals(){
  const sub=cart.reduce((a,l)=>a+lineInfo(l).unit*l.q,0);
  const mode=document.querySelector('input[name="mode"]:checked').value;
  const fee=(mode==="domicilio"&&sub>0)?CONFIG.delivery:0;
  return{sub,fee,total:sub+fee,mode};
}
function renderCart(){
  const count=cart.reduce((a,l)=>a+l.q,0);
  $("#cartCount").textContent=count;
  $("#lines").innerHTML = cart.length?cart.map((l,i)=>{const f=lineInfo(l);return `<div class="line"><div><b>${f.name}</b><small>${cop(f.unit)} c/u</small><div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="Quitar una unidad de ${f.name}">−</button><span>${l.q}</span><button type="button" data-q="1" data-i="${i}" aria-label="Agregar una unidad de ${f.name}">+</button></div></div><div class="lp">${cop(f.unit*l.q)}</div></div>`}).join(""):`<p class="empty">Tu pedido está vacío. Elige una pizza del menú.</p>`;
  $("#checkout").hidden=!cart.length;
  const t=totals();
  $("#sum").innerHTML=`<div><span>Subtotal</span><span>${cop(t.sub)}</span></div><div><span>Domicilio</span><span>${t.mode==="domicilio"?cop(t.fee):"No aplica"}</span></div><div class="tot"><span>Total</span><span>${cop(t.total)}</span></div>`;
  $("#addrField").hidden=t.mode!=="domicilio";
  $("#sendOrder").href=waLink(orderText());
}
$("#lines").addEventListener("click",e=>{
  const b=e.target.closest("[data-q]");if(!b)return;
  const l=cart[+b.dataset.i];l.q+=+b.dataset.q;
  if(l.q<=0)cart.splice(+b.dataset.i,1);
  save();renderCart();
});
function orderText(){
  const t=totals();
  const rows=cart.map(l=>{const f=lineInfo(l);return `• ${l.q} x ${f.name} - ${cop(f.unit*l.q)}`}).join("\n");
  let m=`*Nuevo pedido - Don Pedro Pizzas*\n\n${rows}\n\nSubtotal: ${cop(t.sub)}\n`;
  m+=t.mode==="domicilio"?`Domicilio: ${cop(t.fee)}\n`:`Recoge en el local\n`;
  m+=`*Total: ${cop(t.total)}*\n\nNombre: ${$("#oName").value.trim()}\nCelular: ${$("#oPhone").value.trim()}\n`;
  if(t.mode==="domicilio")m+=`Dirección: ${$("#oAddr").value.trim()}\n`;
  m+=`Pago: ${$("#oPay").value}`;
  const n=$("#oNote").value.trim();if(n)m+=`\nNotas: ${n}`;
  return m;
}
["input","change"].forEach(ev=>$("#drawer").addEventListener(ev,()=>{$("#orderErr").textContent="";renderCart()}));
$("#sendOrder").addEventListener("click",async e=>{
  if($("#sendOrder").dataset.savedOrderId){delete $("#sendOrder").dataset.savedOrderId;return}
  e.preventDefault();
  if(!db){$("#orderErr").textContent="El inicio de sesión todavía no está conectado. Configura primero Supabase.";return}
  if(!currentUser){$("#orderErr").textContent="Inicia sesión o crea una cuenta para guardar tu pedido.";openAccount();return}
  const t=totals();
  let err="";
  if(!cart.length)err="Agrega al menos un producto.";
  else if(!$("#oName").value.trim())err="Escribe tu nombre.";
  else if(!$("#oPhone").value.trim())err="Escribe tu celular de contacto.";
  else if(t.mode==="domicilio"&&!$("#oAddr").value.trim())err="Escribe la dirección de entrega.";
  if(err){$("#orderErr").textContent=err;return}
  const {error:profileError}=await db.rpc("save_my_profile",{
    p_full_name:$("#oName").value.trim(),p_phone:$("#oPhone").value.trim(),
    p_address:$("#oAddr").value.trim()
  });
  if(profileError){$("#orderErr").textContent="No se pudieron guardar tus datos: "+profileError.message;return}
  const {data:createdId,error}=await db.rpc("place_order",{
    p_customer_name:$("#oName").value.trim(),
    p_phone:$("#oPhone").value.trim(),
    p_address:t.mode==="domicilio"?$("#oAddr").value.trim():"",
    p_delivery_mode:t.mode,
    p_payment_method:$("#oPay").value,
    p_note:$("#oNote").value.trim(),
    p_items:cart.map(line=>({id:line.id,size_index:line.s<0?null:line.s,quantity:line.q}))
  });
  if(error){$("#orderErr").textContent="No se pudo guardar el pedido: "+error.message;return}
  const {data:order,error:readError}=await db.from("orders").select("*").eq("id",createdId).single();
  if(readError){$("#orderErr").textContent="El pedido se guardó, pero no se pudo cargar su resumen: "+readError.message;return}
  const rows=order.items.map(item=>`• ${item.quantity} x ${item.name}${item.size_name?` (${item.size_name})`:""} - ${cop(item.line_total)}`).join("\n");
  let message=`*Pedido #${order.order_number} - Don Pedro Pizzas*\n\n${rows}\n\nSubtotal: ${cop(order.subtotal)}\n`;
  message+=order.delivery_mode==="domicilio"?`Domicilio: ${cop(order.delivery_fee)}\n`:"Recoge en el local\n";
  message+=`*Total: ${cop(order.total)}*\n\nNombre: ${order.customer_name}\nCelular: ${order.phone}\n`;
  if(order.address)message+=`Dirección: ${order.address}\n`;
  message+=`Pago: ${order.payment_method}`;
  if(order.note)message+=`\nNotas: ${order.note}`;
  $("#sendOrder").href=waLink(message);
  $("#sendOrder").dataset.savedOrderId=order.id;
  $("#sendOrder").textContent="Continuar por WhatsApp";
  cart=[];save();renderCart();
  $("#sendOrder").href=waLink(message);
  $("#sendOrder").dataset.savedOrderId=order.id;
  $("#sendOrder").textContent="Continuar por WhatsApp";
  $("#orderErr").textContent=`Pedido #${order.order_number} guardado. Pulsa de nuevo para enviarlo por WhatsApp.`;
});

/* Drawer */
const drawer=$("#drawer"),veil=$("#veil");
function openCart(){drawer.hidden=false;veil.hidden=false;renderCart();$("#closeCart").focus()}
function closeCart(){drawer.hidden=true;veil.hidden=true;$("#openCart").focus()}
$("#openCart").addEventListener("click",openCart);
$("#closeCart").addEventListener("click",closeCart);
veil.addEventListener("click",closeCart);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!drawer.hidden)closeCart()});

/* Aviso */
let tt;function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,1800)}

/* ===== Cuentas y pedidos guardados ===== */
const accountDialog=$("#accountDialog");
function setAuthMode(signUp){
  isSignUp=signUp;
  $("#authHeading").textContent=signUp?"Crear cuenta":"Iniciar sesión";
  $("#authSubmit").textContent=signUp?"Crear cuenta":"Iniciar sesión";
  $("#authModeToggle").textContent=signUp?"Ya tengo una cuenta":"Crear cuenta";
  ["signupNameField","signupPhoneField","signupAddressField"].forEach(id=>$("#"+id).hidden=!signUp);
  $("#authPassword").autocomplete=signUp?"new-password":"current-password";
  $("#authNotice").textContent="";
}
function openAccount(){
  if(currentUser){$("#authForm").hidden=true;$("#profilePanel").hidden=false}
  else{$("#authForm").hidden=false;$("#profilePanel").hidden=true}
  if(!accountDialog.open)accountDialog.showModal();
  if(!db)$("#authNotice").textContent="La conexión con Supabase aún no está configurada.";
}
async function loadProfile(user){
  const {data,error}=await db.from("profiles").select("id,email,full_name,phone,address,role").eq("id",user.id).single();
  if(error){$("#profileNotice").textContent="No se pudieron cargar tus datos: "+error.message;return}
  currentProfile=data;
  $("#profileHeading").textContent=data.role==="admin"?"Cuenta de administrador":"Mis datos";
  $("#ordersHeading").textContent=data.role==="admin"?"Pedidos recibidos":"Mis pedidos";
  $("#accountEmail").textContent=user.email||"";
  $("#profileName").value=data.full_name||"";
  $("#profilePhone").value=data.phone||"";
  $("#profileAddress").value=data.address||"";
  $("#accountButton").textContent=data.role==="admin"?"Panel admin":"Mi cuenta";
  $("#oName").value=data.full_name||"";
  $("#oPhone").value=data.phone||"";
  if(data.address)$("#oAddr").value=data.address;
  await loadOrders();
}
async function loadOrders(){
  const box=$("#accountOrders");
  box.innerHTML='<p class="account-muted">Cargando pedidos...</p>';
  const {data,error}=await db.from("orders").select("*").order("created_at",{ascending:false}).limit(100);
  if(error){box.innerHTML=`<p class="notice">No se pudieron cargar los pedidos: ${escapeHTML(error.message)}</p>`;return}
  if(!data.length){box.innerHTML='<p class="account-muted">Aún no tienes pedidos guardados.</p>';return}
  box.innerHTML=data.map(order=>{
    const items=order.items.map(item=>`${item.quantity} × ${item.name}${item.size_name?` (${item.size_name})`:""} — ${cop(item.line_total)}`).join("<br>");
    const statusControl=currentProfile?.role==="admin"
      ?`<label>Estado <select data-order-status="${escapeHTML(order.id)}">${Object.entries(ORDER_STATUSES).map(([key,label])=>`<option value="${key}" ${order.status===key?"selected":""}>${label}</option>`).join("")}</select></label>`
      :`<b>${escapeHTML(ORDER_STATUSES[order.status]||order.status)}</b>`;
    return `<article class="order-card"><header><b>Pedido #${escapeHTML(order.order_number)}</b>${statusControl}</header>
      <small>${escapeHTML(new Date(order.created_at).toLocaleString("es-CO"))}</small>
      <div>${items}</div>      <small>${escapeHTML(order.customer_name)} · ${escapeHTML(order.customer_email)} · ${escapeHTML(order.phone)}${order.address?` · ${escapeHTML(order.address)}`:""}</small>
      <small>${order.delivery_mode==="domicilio"?"Domicilio":"Recoge en local"} · ${escapeHTML(order.payment_method)}</small>
      <b>Total: ${cop(order.total)}</b>${order.note?`<small>Nota: ${escapeHTML(order.note)}</small>`:""}</article>`;
  }).join("");
}
async function syncAuth(user){
  currentUser=user;
  currentProfile=null;
  $("#accountButton").textContent=user?"Mi cuenta":"Iniciar sesión";
  $("#authForm").hidden=!!user;
  $("#profilePanel").hidden=!user;
  if(user)await loadProfile(user);
}
$("#accountButton").addEventListener("click",openAccount);
$("#closeAccount").addEventListener("click",()=>accountDialog.close());
$("#authModeToggle").addEventListener("click",()=>setAuthMode(!isSignUp));
$("#authForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!db){$("#authNotice").textContent="Configura la URL y la clave pública de Supabase para habilitar las cuentas.";return}
  const email=$("#authEmail").value.trim(),password=$("#authPassword").value;
  if(isSignUp&&(!$("#signupName").value.trim()||!$("#signupPhone").value.trim())){
    $("#authNotice").textContent="Escribe tu nombre y celular para crear la cuenta.";return
  }
  $("#authSubmit").disabled=true;
  let result;
  if(isSignUp){
    result=await db.auth.signUp({email,password,options:{data:{
      full_name:$("#signupName").value.trim(),phone:$("#signupPhone").value.trim(),
      address:$("#signupAddress").value.trim()
    }}});
  }else result=await db.auth.signInWithPassword({email,password});
  $("#authSubmit").disabled=false;
  if(result.error){$("#authNotice").textContent="No se pudo completar el acceso: "+result.error.message;return}
  if(isSignUp&&!result.data.session){
    $("#authNotice").textContent="Cuenta creada. Revisa tu correo para confirmar la dirección e iniciar sesión.";return
  }
  if(result.data.user){await syncAuth(result.data.user);$("#authNotice").textContent="";}
});
$("#profileForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!db||!currentUser)return;
  const {error}=await db.rpc("save_my_profile",{
    p_full_name:$("#profileName").value.trim(),p_phone:$("#profilePhone").value.trim(),
    p_address:$("#profileAddress").value.trim()
  });
  if(error){$("#profileNotice").textContent="No se pudieron guardar tus datos: "+error.message;return}
  await loadProfile(currentUser);
  $("#profileNotice").textContent="Tus datos se guardaron correctamente.";
});
$("#passwordForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(!db||!currentUser)return;
  const password=$("#newPassword").value;
  if(password.length<8){$("#passwordNotice").textContent="La contraseña debe tener al menos 8 caracteres.";return}
  if(password!==$("#confirmPassword").value){$("#passwordNotice").textContent="Las contraseñas no coinciden.";return}
  const {error}=await db.auth.updateUser({password});
  if(error){$("#passwordNotice").textContent="No se pudo cambiar la contraseña: "+error.message;return}
  $("#passwordForm").reset();
  $("#passwordNotice").textContent="Contraseña guardada correctamente.";
});
$("#accountOrders").addEventListener("change",async e=>{
  const select=e.target.closest("[data-order-status]");
  if(!select||currentProfile?.role!=="admin")return;
  const {error}=await db.rpc("set_order_status",{
    p_order_id:select.dataset.orderStatus,p_status:select.value
  });
  if(error){$("#profileNotice").textContent="No se pudo actualizar el estado: "+error.message;return}
  $("#profileNotice").textContent="Estado del pedido actualizado.";
});
$("#signOut").addEventListener("click",async()=>{
  if(!db)return;
  const {error}=await db.auth.signOut();
  if(error){$("#profileNotice").textContent="No se pudo cerrar sesión: "+error.message;return}
  $("#profileNotice").textContent="";
  accountDialog.close();
});
if(db){
  db.auth.onAuthStateChange((_event,session)=>{void syncAuth(session?.user||null)});
  db.auth.getSession().then(({data,error})=>{
    if(error){$("#authNotice").textContent="No se pudo recuperar la sesión: "+error.message;return}
    return syncAuth(data.session?.user||null);
  });
}

/* ===== Contenido del negocio ===== */
const hello="Hola Don Pedro Pizzas, quiero hacer un pedido.";
["#heroWa","#fabWa"].forEach(s=>$(s).href=waLink(hello));
$("#fHours").textContent=CONFIG.hours;
$("#cHours").textContent=CONFIG.hours;
$("#fDelivery").textContent="Costo de "+cop(CONFIG.delivery)+" en tu zona";
$("#cPhone").textContent=CONFIG.phoneDisplay;
$("#cAddress").textContent=CONFIG.address;
$("#fAddr").textContent=CONFIG.address+" · "+CONFIG.city+" · WhatsApp "+CONFIG.phoneDisplay;
$("#mapLink").href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(CONFIG.address+", "+CONFIG.city);
$("#copyPhone").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText(CONFIG.phoneDisplay);toast("Número copiado")}
  catch(_){const r=document.createRange();r.selectNodeContents($("#cPhone"));const s=getSelection();s.removeAllRanges();s.addRange(r);toast("Selecciona y copia el número")}
});
function cfUpdate(){
  const n=$("#cfName").value.trim(),m=$("#cfMsg").value.trim();
  $("#cfSend").href=waLink((n?`Hola, soy ${n}. `:"Hola. ")+m);
}
$("#contactForm").addEventListener("input",()=>{$("#cfErr").textContent="";cfUpdate()});
$("#contactForm").addEventListener("submit",e=>e.preventDefault());
$("#cfSend").addEventListener("click",e=>{
  if(!$("#cfMsg").value.trim()){e.preventDefault();$("#cfErr").textContent="Escribe tu mensaje antes de abrir WhatsApp."}
});
cfUpdate();

renderTabs();renderGrid();renderCart();