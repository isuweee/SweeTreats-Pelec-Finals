// ETONG PART NA 'TO AY VIBE CODED KASI 'DI NAMAN AKO MAALAM MAG JAVASCRIPT LMAO


// Product data used by the menu cards and the details modal
const products = [
  {id:"biscoff-cookie",category:"cookies",name:"Biscoff Cookie",image:"assets/biscoff-cookie.png",description:"Chewy brown-butter cookie loaded with Biscoff spread and topped with a Lotus biscuit.",ingredients:"Cookie dough (flour, butter, sugar, eggs), Biscoff biscuits, spread, chocolate chips, and marshmallows.",price:"₱ 90"},
  {id:"pistachio-cookie",category:"cookies",name:"Pistachio Cookies",image:"assets/pistachio-cookie.png",description:"Thick, chewy pistachio cookies packed with roasted pistachios and creamy white chocolate chips.",ingredients:"Pistachio-flavored cookie dough (flour, butter, sugar, eggs, ground/paste pistachios), roasted pistachios, and white chocolate chips.",price:"₱ 95"},
  {id:"red-velvet-cookie",category:"cookies",name:"Red Velvet Cookies",image:"assets/red-velvet-cookie.png",description:"Soft, chewy red velvet cookie studded with crunchy Oreo pieces and white chocolate.",ingredients:"Red velvet cookie dough (flour, cocoa powder, butter, sugar, eggs, red food coloring) and crushed Oreo cookies.",price:"₱ 52.5"},
  {id:"smores-cookie",category:"cookies",name:"S’mores Cookie",image:"assets/smores-cookie.png",description:"Chewy chocolate chip cookie stuffed with melted chocolate and gooey toasted marshmallows.",ingredients:"Chocolate chip cookie dough (flour, butter, sugar, eggs, chocolate chips) and toasted marshmallows.",price:"₱ 82.5"},
  {id:"jam-tarts",category:"pastries",name:"Jam Tarts",image:"assets/jam-tarts.png",description:"Flaky mini pastry shells filled with sweet fruit preserves or Biscoff spreads.",ingredients:"Pastry dough (flour, butter, sugar) and fruit preserves/jam (plus a Biscoff option).",price:"₱ 65"},
  {id:"chocolate-brownies",category:"pastries",name:"Chocolate Brownies",image:"assets/chocolate-brownies.png",description:"Rich, fudgy baked dark chocolate brownie squares. Can be soft brownies or hard",ingredients:"Butter, sugar, eggs, flour, and cocoa powder/melted chocolate.",price:"₱ 52.5"},
  {id:"muffins",category:"pastries",name:"Muffins",image:"assets/berry-muffins.png",description:"Soft, golden-baked muffins bursting with sweet berries. Could be blueberry or strawberry.",ingredients:"Batter (flour, sugar, eggs, butter/oil, milk, baking powder) and mixed berries.",price:"₱ 75"},
  {id:"cream-puffs",category:"pastries",name:"Cream Puffs",image:"assets/cream-puffs.png",description:"Light, airy choux pastry shells with a glossy glaze and creamy filling on top.",ingredients:"Choux pastry (water, butter, flour, eggs), pastry cream/whipped cream filling, and a glossy sugar glaze.",price:"₱ 55"},
  {id:"cheesy-ensaymada",category:"bread",name:"Cheesy Ensaymada",image:"assets/cheesy-ensaymada.png",description:"Soft, buttery brioche topped with creamy spread and shredded cheese on top.",ingredients:"Brioche dough (flour, butter, eggs, sugar, yeast), buttercream, and grated cheese.",price:"₱ 90"},
  {id:"cheese-roll",category:"bread",name:"Cheese Roll",image:"assets/cheese-rolls.png",description:"Fluffy milk-powder-dusted rolls with a savory cheese center. Could be with filings.",ingredients:"Soft sweet bread dough, cheese filling, and powdered milk coating.",price:"₱ 90"},
  {id:"spanish-bread",category:"bread",name:"Spanish Bread",image:"assets/spanish-bread.png",description:"Soft, golden bread rolls filled with a sweet, buttery paste. Simple but delicious.",ingredients:"Soft sweet dough, breadcrumbs, butter, and brown sugar filling.",price:"₱ 25"},
  {id:"pianono",category:"bread",name:"Pianono",image:"assets/pianono-rolls.png",description:"Light, rolled sponge cake with a sweet, buttery filling. Flavors are varied.",ingredients:"Sponge cake (eggs, sugar, flour) and a sweet butter-sugar filling.",price:"₱ 40"},
  {id:"cloud-cake",category:"cake",name:"Cloud Cake",image:"assets/cloud-cakes.png",description:"Rich, moist dark chocolate cake topped with thick, cloud-like cream frosting.",ingredients:"Dark chocolate cake (flour, cocoa powder, sugar, eggs, oil/butter) and whipped cream frosting.",price:"₱ 180"},
  {id:"custom-birthday-cake",category:"cake",name:"Custom Birthday Cake",image:"assets/custom-birthday-cake.png",description:"Freshly baked cake customized to your preferred theme, flavor, and style.",ingredients:"Butter cake base (flour, sugar, eggs, butter) and buttercream or fondant frosting.",price:"₱ 1200"},
  {id:"tiramisu-cake",category:"cake",name:"Tiramisu Cake",image:"assets/tiramisu-cake.png",description:"Espresso-soaked sponge layered with creamy mascarpone and rich cocoa.",ingredients:"Sponge cake, espresso coffee, mascarpone cheese, sugar, eggs, and cocoa powder.",price:"₱ 180"},
  {id:"mini-cake",category:"cake",name:"Mini Cake",image:"assets/mini-cakes.png",description:"Handcrafted bento cakes customized with your favorite colors and messages.",ingredients:"Butter cake base (flour, sugar, eggs, butter) and colored buttercream frosting.",price:"₱ 250"}
];

// Build the menu page: one section per category
const groupOrder = ["featured","bread","cake","cookies","pastries"];
const groupNames = {featured:"Featured",pastries:"Pastries",cookies:"Cookies",cake:"Cake",bread:"Bread"};
const featuredIds = ["pianono","custom-birthday-cake","red-velvet-cookie","chocolate-brownies"];
const groups = document.querySelector("#product-groups");
groupOrder.forEach(category => {
  const items = category === "featured" ? featuredIds.map(id => products.find(product => product.id === id)) : products.filter(product => product.category === category);
  const section = document.createElement("section");
  section.className = "product-group";
  section.dataset.category = category;
  section.id = `menu-${category}`;
  section.innerHTML = `<h2>${groupNames[category]}</h2><div class="product-grid">${items.map(p=>`<article class="product-card" data-category="${p.category}"><div class="product-image"><img src="${p.image}" alt="${p.name}"></div><div class="product-info"><h3>${p.name}</h3><p>${p.description}</p><button type="button" data-product="${p.id}">View Details</button></div></article>`).join("")}</div>`;
  groups.append(section);
});

// Page routing: show the page matching the URL hash
const pages = [...document.querySelectorAll(".page")];
const routeLinks = [...document.querySelectorAll("[data-route]")];
const footer = document.querySelector("footer");
const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
function showRoute(){
  const route = location.hash.slice(1).split("/")[0] || "home";
  const valid = pages.some(page=>page.id===route) ? route : "home";
  pages.forEach(page=>page.classList.toggle("active-page",page.id===valid));
  routeLinks.forEach(link=>link.classList.toggle("active",link.dataset.route===valid));
  footer.hidden = false;
  nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false");
  document.title = `${valid[0].toUpperCase()+valid.slice(1)} | SweeTreats`;
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",showRoute); showRoute();
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open))});

// Menu filter buttons: scroll to the chosen category
const filterButtons=[...document.querySelectorAll("[data-filter]")];
function filterProducts(filter){
  filterButtons.forEach(button=>button.classList.toggle("active",button.dataset.filter===filter));
  document.querySelector(`#menu-${filter}`)?.scrollIntoView({behavior:"smooth",block:"start"});
}
filterButtons.forEach(button=>button.addEventListener("click",()=>filterProducts(button.dataset.filter)));
document.querySelectorAll("[data-filter-link]").forEach(link=>link.addEventListener("click",()=>setTimeout(()=>filterProducts(link.dataset.filterLink),0)));

// Product details modal
const modal=document.querySelector("#product-modal");
const modalClose=document.querySelector("#modal-close");
let previousFocus=null;
function openProduct(id){
  const p=products.find(item=>item.id===id); if(!p)return;
  previousFocus=document.activeElement;
  document.querySelector("#modal-image").src=p.image; document.querySelector("#modal-image").alt=p.name;
  document.querySelector("#modal-category").textContent=p.category;
  document.querySelector("#modal-name").textContent=p.name;
  document.querySelector("#modal-description").textContent=p.description;
  document.querySelector("#modal-ingredients").textContent=p.ingredients;
  document.querySelector("#modal-price").textContent=p.price;
  modal.hidden=false; document.body.style.overflow="hidden"; modalClose.focus();
}
function closeModal(){modal.hidden=true;document.body.style.overflow="";previousFocus?.focus()}
document.addEventListener("click",event=>{const button=event.target.closest("[data-product]");if(button)openProduct(button.dataset.product)});
modalClose.addEventListener("click",closeModal);
modal.addEventListener("click",event=>{if(event.target===modal)closeModal()});
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!modal.hidden)closeModal()});

// Light / dark theme (saved in localStorage)
const themeToggles=[...document.querySelectorAll("[data-theme-toggle]")];
function applyTheme(theme){
  document.documentElement.dataset.theme=theme;
  const dark=theme==="dark";
  themeToggles.forEach(btn=>{
    btn.setAttribute("aria-pressed",String(dark));
    if(btn.classList.contains("theme-toggle"))btn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
    const label=btn.querySelector(".nav-theme-label");
    if(label)label.textContent=dark?"Light mode":"Dark mode";
  });
}
applyTheme(document.documentElement.dataset.theme||"light");
themeToggles.forEach(btn=>btn.addEventListener("click",()=>{
  const next=document.documentElement.dataset.theme==="dark"?"light":"dark";
  applyTheme(next);
  try{localStorage.setItem("theme",next)}catch(e){}
}));

// Back-to-top button
const backToTop=document.querySelector(".back-to-top");
function updateBackToTop(){backToTop.classList.toggle("visible",window.scrollY>300)}
window.addEventListener("scroll",updateBackToTop,{passive:true});
backToTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
updateBackToTop();
