import { useState, useEffect, createContext, useContext } from "react";

// ─── CONTEXT ────────────────────────────────────────────────────────────────
const AppContext = createContext();
const useApp = () => useContext(AppContext);

// ─── DATA ───────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Fruits", "Vegetables", "Dairy", "Snacks", "Beverages", "Household"];

const PRODUCTS = [
  { id:1, name:"Alphonso Mangoes",  category:"Fruits",    price:299, qty:50, image:"🥭", desc:"Premium Ratnagiri Alphonso, 1kg pack", popular:true },
  { id:2, name:"Strawberries",      category:"Fruits",    price:149, qty:30, image:"🍓", desc:"Fresh seasonal strawberries, 500g", popular:false },
  { id:3, name:"Bananas",           category:"Fruits",    price:49,  qty:80, image:"🍌", desc:"Organic Robusta bananas, dozen", popular:true },
  { id:4, name:"Apples",            category:"Fruits",    price:189, qty:60, image:"🍎", desc:"Himachal Pradesh Shimla apples, 1kg", popular:false },
  { id:5, name:"Spinach",           category:"Vegetables",price:39,  qty:40, image:"🥬", desc:"Fresh palak leaves, 250g bunch", popular:true },
  { id:6, name:"Tomatoes",          category:"Vegetables",price:59,  qty:100,image:"🍅", desc:"Farm fresh hybrid tomatoes, 1kg", popular:true },
  { id:7, name:"Onions",            category:"Vegetables",price:45,  qty:120,image:"🧅", desc:"Red Nashik onions, 1kg", popular:false },
  { id:8, name:"Carrots",           category:"Vegetables",price:55,  qty:70, image:"🥕", desc:"Orange carrots, 500g pack", popular:false },
  { id:9, name:"Amul Butter",       category:"Dairy",     price:55,  qty:200,image:"🧈", desc:"Amul salted butter, 100g pack", popular:true },
  { id:10,name:"Full Cream Milk",   category:"Dairy",     price:68,  qty:150,image:"🥛", desc:"Amul Gold full cream milk, 1L", popular:true },
  { id:11,name:"Paneer",            category:"Dairy",     price:110, qty:60, image:"🧀", desc:"Fresh homemade paneer, 200g", popular:false },
  { id:12,name:"Curd",              category:"Dairy",     price:45,  qty:90, image:"🫙", desc:"Desi dahi, 400g pack", popular:false },
  { id:13,name:"Lays Classic",      category:"Snacks",    price:20,  qty:500,image:"🥔", desc:"Classic salted potato chips, 26g", popular:true },
  { id:14,name:"Biscuits",          category:"Snacks",    price:30,  qty:300,image:"🍪", desc:"Parle-G glucose biscuits, 400g", popular:true },
  { id:15,name:"Dark Chocolate",    category:"Snacks",    price:190, qty:80, image:"🍫", desc:"Bournville rich dark chocolate, 80g", popular:false },
  { id:16,name:"Mixed Nuts",        category:"Snacks",    price:349, qty:40, image:"🥜", desc:"Premium assorted dry fruits, 200g", popular:false },
  { id:17,name:"Mango Juice",       category:"Beverages", price:99,  qty:120,image:"🧃", desc:"Slice mango drink, 1L tetra pack", popular:true },
  { id:18,name:"Green Tea",         category:"Beverages", price:149, qty:60, image:"🍵", desc:"Organic Darjeeling green tea, 25 bags", popular:false },
  { id:19,name:"Cold Coffee",       category:"Beverages", price:70,  qty:90, image:"☕", desc:"Nescafe ready cold coffee, 180ml", popular:true },
  { id:20,name:"Coconut Water",     category:"Beverages", price:45,  qty:110,image:"🥥", desc:"Tender coconut water, 250ml", popular:false },
  { id:21,name:"Dish Soap",         category:"Household", price:89,  qty:200,image:"🧴", desc:"Vim dishwash gel lemon, 500ml", popular:false },
  { id:22,name:"Floor Cleaner",     category:"Household", price:119, qty:150,image:"🧹", desc:"Lizol disinfectant floor cleaner, 1L", popular:true },
  { id:23,name:"Detergent Powder",  category:"Household", price:199, qty:100,image:"🧺", desc:"Surf Excel easy wash, 1kg", popular:false },
  { id:24,name:"Tissue Paper",      category:"Household", price:149, qty:300,image:"🧻", desc:"Softouch facial tissues, pack of 200", popular:false },
];

const SLOTS = [
  { id:"s1", label:"9 AM – 12 PM",  available:true,  max:20, booked:12 },
  { id:"s2", label:"12 PM – 3 PM",  available:true,  max:20, booked:18 },
  { id:"s3", label:"3 PM – 6 PM",   available:true,  max:20, booked:7  },
  { id:"s4", label:"6 PM – 9 PM",   available:false, max:20, booked:20 },
];

const ORDERS_DEMO = [
  { id:"ORD-2847", date:"2024-06-10", total:487, status:"delivered",   items:["Mangoes","Milk","Butter"] },
  { id:"ORD-2901", date:"2024-06-12", total:234, status:"out_for_delivery", items:["Tomatoes","Curd","Lays"] },
  { id:"ORD-2965", date:"2024-06-13", total:789, status:"preparing",   items:["Paneer","Green Tea","Nuts"] },
];

// ─── UTILITIES ───────────────────────────────────────────────────────────────
const fmt = (n) => `₹${n.toLocaleString("en-IN")}`;

function Stars({ n = 4 }) {
  return <span style={{color:"#f59e0b"}}>{[...Array(5)].map((_,i)=><span key={i}>{i<n?"★":"☆"}</span>)}</span>;
}

function Badge({ children, color = "#22c55e" }) {
  return (
    <span style={{background:color+"22",color,border:`1px solid ${color}44`,
      padding:"2px 10px",borderRadius:99,fontSize:11,fontWeight:700,letterSpacing:.5}}>
      {children}
    </span>
  );
}

// ─── STATUS HELPERS ──────────────────────────────────────────────────────────
const STATUS_STEPS = ["placed","confirmed","preparing","out_for_delivery","delivered"];
const STATUS_LABEL = { placed:"Order Placed",confirmed:"Confirmed",preparing:"Preparing",out_for_delivery:"Out for Delivery",delivered:"Delivered" };
const STATUS_COLOR = { placed:"#6366f1",confirmed:"#3b82f6",preparing:"#f59e0b",out_for_delivery:"#f97316",delivered:"#22c55e" };

// ─── STYLES ──────────────────────────────────────────────────────────────────
const css = {
  app: {
    fontFamily:"'DM Sans', 'Segoe UI', sans-serif",
    background:"#f0fdf4",
    minHeight:"100vh",
    color:"#14532d",
  },
  navbar: {
    background:"#14532d",
    color:"#fff",
    display:"flex",
    alignItems:"center",
    justifyContent:"space-between",
    padding:"0 32px",
    height:64,
    boxShadow:"0 2px 16px #14532d44",
    position:"sticky",top:0,zIndex:100,
  },
  logo: {
    fontFamily:"'Playfair Display', Georgia, serif",
    fontSize:24,fontWeight:700,letterSpacing:-0.5,
    display:"flex",alignItems:"center",gap:8,cursor:"pointer",
    color:"#bbf7d0",
  },
  navLinks: {
    display:"flex",gap:4,alignItems:"center",
  },
  navBtn: (active) => ({
    background: active ? "#16a34a" : "transparent",
    color:"#dcfce7",
    border:"none",
    padding:"8px 16px",
    borderRadius:8,
    cursor:"pointer",
    fontSize:14,
    fontWeight:500,
    transition:"background .2s",
  }),
  cartBtn: {
    background:"#22c55e",
    color:"#fff",
    border:"none",
    padding:"8px 18px",
    borderRadius:99,
    cursor:"pointer",
    fontWeight:700,
    fontSize:14,
    display:"flex",alignItems:"center",gap:6,
    boxShadow:"0 2px 8px #22c55e44",
  },
  page: { maxWidth:1200, margin:"0 auto", padding:"32px 24px" },
  h1: { fontSize:32,fontFamily:"'Playfair Display',Georgia,serif",fontWeight:700,marginBottom:8,color:"#14532d" },
  h2: { fontSize:22,fontWeight:700,marginBottom:16,color:"#166534" },
  card: {
    background:"#fff",
    borderRadius:16,
    boxShadow:"0 2px 12px #14532d14",
    overflow:"hidden",
    transition:"transform .2s, box-shadow .2s",
    cursor:"pointer",
    border:"1px solid #dcfce7",
  },
  input: {
    width:"100%",
    padding:"10px 14px",
    borderRadius:10,
    border:"1.5px solid #bbf7d0",
    fontSize:14,
    outline:"none",
    background:"#f0fdf4",
    color:"#14532d",
    boxSizing:"border-box",
  },
  btn: (variant="primary") => ({
    background: variant==="primary" ? "#16a34a" : variant==="danger" ? "#ef4444" : "#e2e8f0",
    color: variant==="secondary" ? "#475569" : "#fff",
    border:"none",
    padding:"10px 22px",
    borderRadius:10,
    cursor:"pointer",
    fontWeight:600,
    fontSize:14,
    transition:"opacity .2s, transform .15s",
    display:"inline-flex",alignItems:"center",gap:6,
  }),
  grid: (cols=4) => ({
    display:"grid",
    gridTemplateColumns:`repeat(auto-fill, minmax(${cols===4?220:280}px,1fr))`,
    gap:20,
    marginTop:24,
  }),
};

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Navbar({ page, setPage, cartCount, user, setUser }) {
  const pages = user?.role === "admin"
    ? ["dashboard","products","orders","drivers"]
    : ["home","products","orders","profile"];

  return (
    <nav style={css.navbar}>
      <div style={css.logo} onClick={() => setPage(user?.role==="admin"?"dashboard":"home")}>
        🛒 FreshMart
      </div>
      <div style={css.navLinks}>
        {pages.map(p => (
          <button key={p} style={css.navBtn(page===p)} onClick={() => setPage(p)}>
            {p.charAt(0).toUpperCase()+p.slice(1)}
          </button>
        ))}
      </div>
      <div style={{display:"flex",gap:10,alignItems:"center"}}>
        {user ? (
          <>
            {user.role !== "admin" && (
              <button style={css.cartBtn} onClick={() => setPage("cart")}>
                🛒 Cart {cartCount > 0 && <span style={{background:"#fff",color:"#16a34a",borderRadius:99,width:20,height:20,display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800}}>{cartCount}</span>}
              </button>
            )}
            <span style={{color:"#bbf7d0",fontSize:13}}>👤 {user.name}</span>
            <button style={css.navBtn(false)} onClick={() => { setUser(null); setPage("home"); }}>Logout</button>
          </>
        ) : (
          <button style={css.cartBtn} onClick={() => setPage("login")}>Login / Sign Up</button>
        )}
      </div>
    </nav>
  );
}

// ── HOME PAGE ──
function HomePage({ setPage, products }) {
  return (
    <div>
      {/* Hero */}
      <div style={{background:"linear-gradient(135deg,#14532d,#16a34a)",color:"#fff",padding:"64px 24px",textAlign:"center",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-40,right:-40,fontSize:200,opacity:.07,pointerEvents:"none"}}>🛒</div>
        <p style={{fontSize:13,letterSpacing:4,textTransform:"uppercase",color:"#86efac",marginBottom:8}}>Your neighbourhood store, online</p>
        <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:52,fontWeight:700,margin:"0 0 16px",lineHeight:1.1}}>
          Fresh Groceries<br/>Delivered to Your Door
        </h1>
        <p style={{fontSize:18,color:"#bbf7d0",marginBottom:32,maxWidth:500,margin:"0 auto 32px"}}>
          Order from 200+ products and get delivery in under 2 hours.
        </p>
        <button style={{...css.btn(),...{padding:"14px 36px",fontSize:16,borderRadius:99,boxShadow:"0 4px 20px #00000033"}}} onClick={() => setPage("products")}>
          Shop Now →
        </button>
      </div>

      {/* Categories */}
      <div style={{...css.page,...{paddingTop:48}}}>
        <h2 style={css.h2}>Shop by Category</h2>
        <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
          {CATEGORIES.filter(c=>c!=="All").map(cat => {
            const icons = {Fruits:"🍎",Vegetables:"🥦",Dairy:"🥛",Snacks:"🍪",Beverages:"🧃",Household:"🧴"};
            return (
              <button key={cat} onClick={() => setPage("products")} style={{
                background:"#fff",border:"1.5px solid #bbf7d0",borderRadius:14,
                padding:"18px 28px",cursor:"pointer",fontSize:14,fontWeight:600,
                color:"#14532d",display:"flex",flexDirection:"column",alignItems:"center",gap:8,
                transition:"all .2s",boxShadow:"0 2px 8px #14532d0a",minWidth:100,
              }}>
                <span style={{fontSize:32}}>{icons[cat]}</span>
                {cat}
              </button>
            );
          })}
        </div>

        {/* Popular Products */}
        <h2 style={{...css.h2,...{marginTop:48}}}>🔥 Popular Right Now</h2>
        <div style={css.grid(4)}>
          {products.filter(p=>p.popular).slice(0,8).map(p => (
            <ProductCard key={p.id} product={p} compact />
          ))}
        </div>

        {/* Promo Banner */}
        <div style={{marginTop:48,background:"linear-gradient(120deg,#fef9c3,#fde68a)",borderRadius:20,padding:"32px 40px",display:"flex",justifyContent:"space-between",alignItems:"center",border:"1.5px solid #fcd34d"}}>
          <div>
            <div style={{fontSize:12,letterSpacing:3,color:"#92400e",fontWeight:700,marginBottom:4}}>LOYALTY PROGRAM</div>
            <h3 style={{fontSize:24,fontFamily:"'Playfair Display',Georgia,serif",color:"#78350f",margin:"0 0 8px"}}>Earn Reward Points 🎁</h3>
            <p style={{color:"#92400e",margin:0}}>₹100 spent = 10 points · 100 points = ₹10 off your next order</p>
          </div>
          <div style={{fontSize:80}}>🏆</div>
        </div>
      </div>
    </div>
  );
}

// ── PRODUCT CARD ──
function ProductCard({ product, compact, onAdd }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{...css.card,...(hov?{transform:"translateY(-4px)",boxShadow:"0 8px 32px #14532d22"}:{})}}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}>
      <div style={{background:"linear-gradient(135deg,#f0fdf4,#dcfce7)",padding:"24px",textAlign:"center",fontSize:compact?56:72}}>
        {product.image}
      </div>
      <div style={{padding:"16px"}}>
        <div style={{fontSize:11,color:"#16a34a",fontWeight:700,letterSpacing:1,marginBottom:4}}>{product.category.toUpperCase()}</div>
        <div style={{fontWeight:700,fontSize:15,marginBottom:4,color:"#14532d"}}>{product.name}</div>
        {!compact && <div style={{fontSize:12,color:"#6b7280",marginBottom:8}}>{product.desc}</div>}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}}>
          <span style={{fontSize:18,fontWeight:800,color:"#16a34a"}}>{fmt(product.price)}</span>
          {onAdd && (
            <button style={css.btn()} onClick={(e) => { e.stopPropagation(); onAdd(product); }}
              onMouseEnter={e=>e.target.style.opacity=.85} onMouseLeave={e=>e.target.style.opacity=1}>
              + Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── PRODUCTS PAGE ──
function ProductsPage({ products, addToCart }) {
  const [cat, setCat] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const filtered = products
    .filter(p => (cat === "All" || p.category === cat) && p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a,b) => sort==="price_asc" ? a.price-b.price : sort==="price_desc" ? b.price-a.price : sort==="popular" ? (b.popular?1:0)-(a.popular?1:0) : 0);

  return (
    <div style={css.page}>
      <h1 style={css.h1}>All Products</h1>
      <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:24,alignItems:"center"}}>
        <input style={{...css.input,...{maxWidth:280}}} placeholder="🔍  Search products…" value={search} onChange={e=>setSearch(e.target.value)} />
        <select style={{...css.input,...{maxWidth:160}}} value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price_asc">Price: Low → High</option>
          <option value="price_desc">Price: High → Low</option>
          <option value="popular">Popular First</option>
        </select>
      </div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24}}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setCat(c)} style={{
            background: cat===c ? "#16a34a" : "#fff",
            color: cat===c ? "#fff" : "#14532d",
            border:"1.5px solid "+(cat===c?"#16a34a":"#bbf7d0"),
            borderRadius:99,padding:"6px 18px",cursor:"pointer",fontWeight:600,fontSize:13,
          }}>{c}</button>
        ))}
      </div>
      <p style={{color:"#6b7280",fontSize:13,marginBottom:16}}>{filtered.length} items</p>
      <div style={css.grid(4)}>
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} onAdd={addToCart} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div style={{textAlign:"center",padding:"80px 0",color:"#9ca3af"}}>
          <div style={{fontSize:64}}>🔍</div>
          <div style={{fontSize:18,marginTop:8}}>No products found</div>
        </div>
      )}
    </div>
  );
}

// ── CART PAGE ──
function CartPage({ cart, setCart, setPage }) {
  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id===id ? {...i, qty: Math.max(1, i.qty+delta)} : i));
  };
  const remove = (id) => setCart(prev => prev.filter(i => i.id!==id));
  const subtotal = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax + (subtotal > 0 ? 40 : 0);

  return (
    <div style={css.page}>
      <h1 style={css.h1}>🛒 Your Cart</h1>
      {cart.length === 0 ? (
        <div style={{textAlign:"center",padding:"80px 0"}}>
          <div style={{fontSize:80}}>🛒</div>
          <h2 style={{color:"#9ca3af"}}>Your cart is empty</h2>
          <button style={{...css.btn(),...{marginTop:16,padding:"12px 32px"}}} onClick={() => setPage("products")}>Browse Products</button>
        </div>
      ) : (
        <div style={{display:"grid",gridTemplateColumns:"1fr 340px",gap:24,alignItems:"start"}}>
          <div>
            {cart.map(item => (
              <div key={item.id} style={{background:"#fff",borderRadius:14,padding:"16px 20px",marginBottom:12,display:"flex",alignItems:"center",gap:16,border:"1.5px solid #dcfce7",boxShadow:"0 2px 8px #14532d0a"}}>
                <div style={{fontSize:40,background:"#f0fdf4",borderRadius:10,width:60,height:60,display:"flex",alignItems:"center",justifyContent:"center"}}>{item.image}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,color:"#14532d"}}>{item.name}</div>
                  <div style={{fontSize:13,color:"#6b7280"}}>{fmt(item.price)} each</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <button onClick={() => updateQty(item.id,-1)} style={{width:30,height:30,borderRadius:8,border:"1.5px solid #bbf7d0",background:"#f0fdf4",cursor:"pointer",fontWeight:700,fontSize:16}}>−</button>
                  <span style={{fontWeight:700,minWidth:24,textAlign:"center"}}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id,1)} style={{width:30,height:30,borderRadius:8,border:"1.5px solid #bbf7d0",background:"#f0fdf4",cursor:"pointer",fontWeight:700,fontSize:16}}>+</button>
                </div>
                <div style={{fontWeight:800,color:"#16a34a",minWidth:70,textAlign:"right"}}>{fmt(item.price*item.qty)}</div>
                <button onClick={() => remove(item.id)} style={{background:"#fee2e2",color:"#ef4444",border:"none",borderRadius:8,width:32,height:32,cursor:"pointer",fontSize:16}}>✕</button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{background:"#fff",borderRadius:16,padding:"24px",border:"1.5px solid #dcfce7",boxShadow:"0 2px 12px #14532d14",position:"sticky",top:80}}>
            <h2 style={{...css.h2,...{marginBottom:20}}}>Order Summary</h2>
            {[["Subtotal", fmt(subtotal)],["Delivery", fmt(40)],["GST (5%)", fmt(tax)],["Total", fmt(total)]].map(([l,v],i) => (
              <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderTop:i===3?"2px solid #dcfce7":"none",marginTop:i===3?8:0,fontWeight:i===3?800:400,fontSize:i===3?18:14,color:i===3?"#16a34a":"#374151"}}>
                <span>{l}</span><span>{v}</span>
              </div>
            ))}
            <button style={{...css.btn(),...{width:"100%",marginTop:20,padding:"14px",fontSize:16,justifyContent:"center",borderRadius:12}}} onClick={() => setPage("checkout")}>
              Proceed to Checkout →
            </button>
            <div style={{fontSize:11,color:"#9ca3af",textAlign:"center",marginTop:10}}>🔒 Secure & encrypted checkout</div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── CHECKOUT PAGE ──
function CheckoutPage({ cart, setCart, setPage, user, addOrder }) {
  const [slot, setSlot] = useState(null);
  const [method, setMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [addr, setAddr] = useState(user?.address || "");
  const [step, setStep] = useState(1); // 1=slot, 2=payment, 3=confirm
  const [placed, setPlaced] = useState(false);

  const subtotal = cart.reduce((s,i) => s + i.price*i.qty, 0);
  const total = subtotal + Math.round(subtotal*.05) + 40;

  const placeOrder = () => {
    const order = {
      id: "ORD-"+Math.floor(Math.random()*9000+1000),
      date: new Date().toISOString().split("T")[0],
      total,
      status: "placed",
      items: cart.map(i=>i.name),
      slot: SLOTS.find(s=>s.id===slot)?.label,
    };
    addOrder(order);
    setCart([]);
    setPlaced(true);
  };

  if (placed) return (
    <div style={{...css.page,...{textAlign:"center",paddingTop:80}}}>
      <div style={{fontSize:80}}>✅</div>
      <h1 style={{...css.h1,...{marginTop:16}}}>Order Placed Successfully!</h1>
      <p style={{color:"#6b7280",fontSize:16}}>Your groceries will be delivered in your selected slot.</p>
      <div style={{display:"flex",gap:12,justifyContent:"center",marginTop:24}}>
        <button style={css.btn()} onClick={() => setPage("orders")}>Track Order</button>
        <button style={css.btn("secondary")} onClick={() => setPage("home")}>Back to Home</button>
      </div>
    </div>
  );

  return (
    <div style={css.page}>
      <h1 style={css.h1}>Checkout</h1>
      {/* Steps */}
      <div style={{display:"flex",gap:0,marginBottom:32}}>
        {["Delivery Slot","Payment","Confirm"].map((s,i) => (
          <div key={s} style={{display:"flex",alignItems:"center",flex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div style={{width:32,height:32,borderRadius:99,background:step>i+1?"#22c55e":step===i+1?"#16a34a":"#e2e8f0",color:step>=i+1?"#fff":"#9ca3af",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13}}>
                {step>i+1 ? "✓" : i+1}
              </div>
              <span style={{fontWeight:step===i+1?700:400,color:step===i+1?"#14532d":"#9ca3af",fontSize:14}}>{s}</span>
            </div>
            {i<2 && <div style={{flex:1,height:2,background:step>i+1?"#22c55e":"#e2e8f0",margin:"0 12px"}} />}
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:24,alignItems:"start"}}>
        <div>
          {/* Step 1: Slot */}
          {step === 1 && (
            <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
              <h2 style={css.h2}>Choose Delivery Address & Slot</h2>
              <label style={{fontSize:13,fontWeight:600,color:"#374151",display:"block",marginBottom:6}}>Delivery Address</label>
              <textarea style={{...css.input,...{resize:"vertical",minHeight:80,marginBottom:20}}} value={addr} onChange={e=>setAddr(e.target.value)} placeholder="Enter your full delivery address..." />
              <h3 style={{fontSize:16,fontWeight:700,marginBottom:12,color:"#166534"}}>Select Time Slot</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                {SLOTS.map(s => (
                  <div key={s.id} onClick={() => s.available && setSlot(s.id)} style={{
                    padding:"16px",borderRadius:12,border:`2px solid ${slot===s.id?"#16a34a":s.available?"#bbf7d0":"#e5e7eb"}`,
                    background:slot===s.id?"#f0fdf4":s.available?"#fff":"#f9fafb",
                    cursor:s.available?"pointer":"not-allowed",opacity:s.available?1:.5,
                    transition:"all .2s",
                  }}>
                    <div style={{fontWeight:700,color:s.available?"#14532d":"#9ca3af"}}>{s.label}</div>
                    <div style={{fontSize:12,color:"#6b7280",marginTop:4}}>{s.available ? `${s.max-s.booked} slots left` : "Fully booked"}</div>
                    {!s.available && <Badge color="#ef4444">Full</Badge>}
                  </div>
                ))}
              </div>
              <button style={{...css.btn(),...{marginTop:20,padding:"12px 32px"}}} disabled={!slot||!addr} onClick={() => setStep(2)}>
                Continue →
              </button>
            </div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
              <h2 style={css.h2}>Payment Method</h2>
              {[["upi","📱 UPI"],["card","💳 Credit/Debit Card"],["netbanking","🏦 Net Banking"],["cod","💵 Cash on Delivery"]].map(([v,l]) => (
                <div key={v} onClick={() => setMethod(v)} style={{display:"flex",alignItems:"center",gap:12,padding:"14px 16px",borderRadius:12,border:`2px solid ${method===v?"#16a34a":"#e5e7eb"}`,marginBottom:10,cursor:"pointer",background:method===v?"#f0fdf4":"#fff"}}>
                  <div style={{width:20,height:20,borderRadius:99,border:`2px solid ${method===v?"#16a34a":"#9ca3af"}`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    {method===v && <div style={{width:10,height:10,borderRadius:99,background:"#16a34a"}} />}
                  </div>
                  <span style={{fontWeight:600,color:"#14532d"}}>{l}</span>
                </div>
              ))}
              {method==="upi" && <input style={{...css.input,...{marginTop:8}}} placeholder="Enter UPI ID (e.g. yourname@paytm)" value={upiId} onChange={e=>setUpiId(e.target.value)} />}
              <div style={{display:"flex",gap:10,marginTop:20}}>
                <button style={css.btn("secondary")} onClick={() => setStep(1)}>← Back</button>
                <button style={css.btn()} onClick={() => setStep(3)}>Review Order →</button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 3 && (
            <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
              <h2 style={css.h2}>Review & Confirm</h2>
              <div style={{background:"#f0fdf4",borderRadius:10,padding:14,marginBottom:16}}>
                <div style={{fontSize:13,color:"#6b7280"}}>📍 Delivering to</div>
                <div style={{fontWeight:600,color:"#14532d",marginTop:2}}>{addr}</div>
              </div>
              <div style={{background:"#f0fdf4",borderRadius:10,padding:14,marginBottom:16}}>
                <div style={{fontSize:13,color:"#6b7280"}}>🕐 Slot</div>
                <div style={{fontWeight:600,color:"#14532d",marginTop:2}}>{SLOTS.find(s=>s.id===slot)?.label}</div>
              </div>
              <div style={{background:"#f0fdf4",borderRadius:10,padding:14,marginBottom:16}}>
                <div style={{fontSize:13,color:"#6b7280"}}>💳 Payment</div>
                <div style={{fontWeight:600,color:"#14532d",marginTop:2}}>{method==="upi"?"UPI – "+upiId:method==="card"?"Card":method==="netbanking"?"Net Banking":"Cash on Delivery"}</div>
              </div>
              <div style={{display:"flex",gap:10}}>
                <button style={css.btn("secondary")} onClick={() => setStep(2)}>← Back</button>
                <button style={{...css.btn(),...{padding:"12px 32px",fontSize:16}}} onClick={placeOrder}>
                  🎉 Place Order – {fmt(total)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mini summary */}
        <div style={{background:"#fff",borderRadius:16,padding:20,border:"1.5px solid #dcfce7",position:"sticky",top:80}}>
          <h3 style={{fontWeight:700,marginBottom:12,color:"#166534"}}>Items ({cart.length})</h3>
          {cart.map(i => (
            <div key={i.id} style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6,color:"#374151"}}>
              <span>{i.image} {i.name} ×{i.qty}</span>
              <span style={{fontWeight:600}}>{fmt(i.price*i.qty)}</span>
            </div>
          ))}
          <div style={{borderTop:"1.5px solid #dcfce7",marginTop:12,paddingTop:12,fontWeight:800,fontSize:16,color:"#16a34a",display:"flex",justifyContent:"space-between"}}>
            <span>Total</span><span>{fmt(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ORDERS PAGE ──
function OrdersPage({ orders }) {
  const allOrders = [...ORDERS_DEMO, ...orders];
  return (
    <div style={css.page}>
      <h1 style={css.h1}>My Orders</h1>
      {allOrders.length === 0 && (
        <div style={{textAlign:"center",padding:80,color:"#9ca3af"}}>
          <div style={{fontSize:64}}>📦</div>
          <div style={{fontSize:18,marginTop:8}}>No orders yet</div>
        </div>
      )}
      {allOrders.map(order => {
        const stepIdx = STATUS_STEPS.indexOf(order.status);
        return (
          <div key={order.id} style={{background:"#fff",borderRadius:16,padding:24,marginBottom:16,border:"1.5px solid #dcfce7",boxShadow:"0 2px 8px #14532d0a"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
              <div>
                <div style={{fontWeight:800,fontSize:16,color:"#14532d"}}>{order.id}</div>
                <div style={{fontSize:13,color:"#6b7280"}}>Ordered on {order.date}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{fontWeight:800,fontSize:18,color:"#16a34a"}}>{fmt(order.total)}</div>
                <Badge color={STATUS_COLOR[order.status]}>{STATUS_LABEL[order.status]}</Badge>
              </div>
            </div>

            {/* Progress */}
            <div style={{display:"flex",alignItems:"center",marginBottom:16}}>
              {STATUS_STEPS.map((s, i) => (
                <div key={s} style={{display:"flex",alignItems:"center",flex:i<4?1:"none"}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                    <div style={{width:28,height:28,borderRadius:99,background:i<=stepIdx?STATUS_COLOR[order.status]:"#e5e7eb",color:i<=stepIdx?"#fff":"#9ca3af",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700}}>
                      {i<=stepIdx?"✓":i+1}
                    </div>
                    <span style={{fontSize:9,color:i<=stepIdx?"#374151":"#9ca3af",textAlign:"center",maxWidth:56}}>{STATUS_LABEL[s]}</span>
                  </div>
                  {i<4 && <div style={{flex:1,height:2,background:i<stepIdx?STATUS_COLOR[order.status]:"#e5e7eb",margin:"0 4px",marginBottom:16}} />}
                </div>
              ))}
            </div>

            <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
              {order.items.map(item => (
                <span key={item} style={{background:"#f0fdf4",color:"#166534",padding:"4px 12px",borderRadius:99,fontSize:12,border:"1px solid #bbf7d0"}}>{item}</span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── PROFILE PAGE ──
function ProfilePage({ user, setUser }) {
  const [form, setForm] = useState({ ...user });
  const [saved, setSaved] = useState(false);
  const save = () => { setUser(form); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div style={css.page}>
      <h1 style={css.h1}>My Profile</h1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,maxWidth:800}}>
        <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7",gridColumn:"span 2"}}>
          <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:24}}>
            <div style={{width:72,height:72,borderRadius:99,background:"linear-gradient(135deg,#16a34a,#22c55e)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,color:"#fff"}}>
              {user.name[0]}
            </div>
            <div>
              <div style={{fontWeight:800,fontSize:20,color:"#14532d"}}>{user.name}</div>
              <div style={{color:"#6b7280"}}>{user.email}</div>
              <div style={{marginTop:4}}><Badge>🏆 Gold Member</Badge></div>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {[["Name","name","text"],["Email","email","email"],["Phone","phone","tel"],["Address","address","text"]].map(([l,k,t]) => (
              <div key={k} style={{gridColumn:k==="address"?"span 2":""}}>
                <label style={{fontSize:13,fontWeight:600,color:"#374151",display:"block",marginBottom:6}}>{l}</label>
                <input type={t} style={css.input} value={form[k]||""} onChange={e=>setForm({...form,[k]:e.target.value})} />
              </div>
            ))}
          </div>

          <button style={{...css.btn(),...{marginTop:20}}} onClick={save}>
            {saved ? "✓ Saved!" : "Save Changes"}
          </button>
        </div>

        {/* Loyalty */}
        <div style={{background:"linear-gradient(135deg,#fef9c3,#fde68a)",borderRadius:16,padding:24,border:"1.5px solid #fcd34d"}}>
          <h3 style={{color:"#78350f",margin:"0 0 8px"}}>🏆 Loyalty Points</h3>
          <div style={{fontSize:48,fontWeight:800,color:"#92400e"}}>240</div>
          <div style={{fontSize:13,color:"#78350f"}}>= ₹24 discount on next order</div>
          <div style={{marginTop:16,background:"#fef3c7",borderRadius:8,padding:10,fontSize:12,color:"#92400e"}}>
            ₹100 spend = 10 points · 100 pts = ₹10 off
          </div>
        </div>

        {/* Stats */}
        <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
          <h3 style={{color:"#166534",margin:"0 0 16px"}}>📊 My Stats</h3>
          {[["Total Orders","3"],["Total Spent","₹1,510"],["Fav Category","Dairy"],["Avg Order","₹503"]].map(([l,v]) => (
            <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid #f0fdf4"}}>
              <span style={{fontSize:13,color:"#6b7280"}}>{l}</span>
              <span style={{fontWeight:700,color:"#14532d"}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── LOGIN PAGE ──
function LoginPage({ setUser, setPage }) {
  const [tab, setTab] = useState("login");
  const [form, setForm] = useState({ name:"", email:"", password:"", phone:"", address:"" });
  const [err, setErr] = useState("");

  const handle = () => {
    if (!form.email || !form.password) { setErr("Please fill all fields"); return; }
    if (form.email === "admin@freshmart.com") {
      setUser({ name:"Admin", email:form.email, role:"admin" });
      setPage("dashboard");
    } else {
      setUser({ name: form.name || "Customer", email:form.email, phone:form.phone, address:form.address, role:"customer" });
      setPage("home");
    }
  };

  return (
    <div style={{minHeight:"calc(100vh - 64px)",background:"linear-gradient(135deg,#f0fdf4,#dcfce7)",display:"flex",alignItems:"center",justifyContent:"center",padding:24}}>
      <div style={{background:"#fff",borderRadius:24,padding:"40px",width:"100%",maxWidth:420,boxShadow:"0 8px 40px #14532d22",border:"1.5px solid #dcfce7"}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontSize:48}}>🛒</div>
          <h1 style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:28,color:"#14532d",margin:"8px 0 4px"}}>FreshMart</h1>
          <p style={{color:"#6b7280",fontSize:13}}>Your neighbourhood grocery store</p>
        </div>

        <div style={{display:"flex",marginBottom:24,background:"#f0fdf4",borderRadius:10,padding:4}}>
          {["login","register"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{flex:1,background:tab===t?"#16a34a":"transparent",color:tab===t?"#fff":"#6b7280",border:"none",padding:"8px",borderRadius:8,cursor:"pointer",fontWeight:600,fontSize:14,transition:"all .2s"}}>
              {t==="login"?"Login":"Register"}
            </button>
          ))}
        </div>

        {tab==="register" && (
          <>
            <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>Full Name</label>
            <input style={{...css.input,...{marginBottom:12}}} placeholder="Rahul Sharma" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>Phone</label>
            <input style={{...css.input,...{marginBottom:12}}} placeholder="+91 98765 43210" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} />
          </>
        )}
        <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>Email</label>
        <input type="email" style={{...css.input,...{marginBottom:12}}} placeholder="you@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
        <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>Password</label>
        <input type="password" style={{...css.input,...{marginBottom:4}}} placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />

        {err && <div style={{color:"#ef4444",fontSize:12,marginBottom:8}}>{err}</div>}

        <button style={{...css.btn(),...{width:"100%",marginTop:16,padding:"13px",fontSize:15,justifyContent:"center",borderRadius:12}}} onClick={handle}>
          {tab==="login" ? "Login →" : "Create Account →"}
        </button>

        <p style={{textAlign:"center",fontSize:12,color:"#9ca3af",marginTop:16}}>
          Admin: admin@freshmart.com / any password
        </p>
      </div>
    </div>
  );
}

// ── ADMIN DASHBOARD ──
function AdminDashboard({ products, setProducts, orders }) {
  const allOrders = [...ORDERS_DEMO, ...orders];
  const revenue = allOrders.reduce((s,o) => s+o.total, 0);
  const stats = [
    { label:"Total Revenue",  value:fmt(revenue),          icon:"💰", color:"#16a34a" },
    { label:"Total Orders",   value:allOrders.length,      icon:"📦", color:"#3b82f6" },
    { label:"Products",       value:products.length,       icon:"🛒", color:"#f59e0b" },
    { label:"Customers",      value:142,                   icon:"👥", color:"#8b5cf6" },
  ];

  return (
    <div style={css.page}>
      <h1 style={css.h1}>Admin Dashboard</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16,marginBottom:32}}>
        {stats.map(s => (
          <div key={s.label} style={{background:"#fff",borderRadius:14,padding:"20px",border:"1.5px solid #dcfce7",boxShadow:"0 2px 8px #14532d0a"}}>
            <div style={{fontSize:32}}>{s.icon}</div>
            <div style={{fontSize:26,fontWeight:800,color:s.color,marginTop:8}}>{s.value}</div>
            <div style={{fontSize:13,color:"#6b7280"}}>{s.label}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
        {/* Recent orders */}
        <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
          <h2 style={css.h2}>Recent Orders</h2>
          {allOrders.slice(0,5).map(o => (
            <div key={o.id} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #f0fdf4",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700,fontSize:13,color:"#14532d"}}>{o.id}</div>
                <div style={{fontSize:12,color:"#9ca3af"}}>{o.date}</div>
              </div>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <span style={{fontWeight:700,color:"#16a34a"}}>{fmt(o.total)}</span>
                <Badge color={STATUS_COLOR[o.status]}>{STATUS_LABEL[o.status]}</Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Inventory alerts */}
        <div style={{background:"#fff",borderRadius:16,padding:24,border:"1.5px solid #dcfce7"}}>
          <h2 style={css.h2}>Low Inventory Alerts</h2>
          {products.filter(p=>p.qty<50).map(p => (
            <div key={p.id} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid #f0fdf4",alignItems:"center"}}>
              <div style={{display:"flex",gap:8,alignItems:"center"}}>
                <span style={{fontSize:24}}>{p.image}</span>
                <div>
                  <div style={{fontWeight:600,fontSize:13,color:"#14532d"}}>{p.name}</div>
                  <div style={{fontSize:12,color:"#9ca3af"}}>{p.category}</div>
                </div>
              </div>
              <Badge color={p.qty<20?"#ef4444":"#f59e0b"}>{p.qty} left</Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── ADMIN PRODUCTS PAGE ──
function AdminProducts({ products, setProducts }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name:"", category:"Fruits", price:"", qty:"", image:"🛒", desc:"" });
  const [search, setSearch] = useState("");

  const add = () => {
    if (!form.name || !form.price || !form.qty) return;
    setProducts(prev => [...prev, { ...form, id: Date.now(), price:+form.price, qty:+form.qty, popular:false }]);
    setForm({ name:"", category:"Fruits", price:"", qty:"", image:"🛒", desc:"" });
    setShowForm(false);
  };

  const del = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const filtered = products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={css.page}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
        <h1 style={css.h1}>Product Management</h1>
        <button style={css.btn()} onClick={() => setShowForm(!showForm)}>+ Add Product</button>
      </div>

      {showForm && (
        <div style={{background:"#fff",borderRadius:16,padding:24,marginBottom:24,border:"1.5px solid #22c55e",boxShadow:"0 4px 24px #16a34a14"}}>
          <h2 style={css.h2}>Add New Product</h2>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
            {[["Product Name","name","text"],["Price (₹)","price","number"],["Quantity","qty","number"],["Image Emoji","image","text"],["Description","desc","text"]].map(([l,k,t]) => (
              <div key={k} style={{gridColumn:k==="desc"?"span 2":""}}>
                <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>{l}</label>
                <input type={t} style={css.input} value={form[k]} onChange={e=>setForm({...form,[k]:e.target.value})} />
              </div>
            ))}
            <div>
              <label style={{fontSize:13,fontWeight:600,display:"block",marginBottom:6,color:"#374151"}}>Category</label>
              <select style={css.input} value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                {CATEGORIES.filter(c=>c!=="All").map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div style={{display:"flex",gap:10,marginTop:16}}>
            <button style={css.btn()} onClick={add}>Add Product</button>
            <button style={css.btn("secondary")} onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </div>
      )}

      <input style={{...css.input,...{maxWidth:320,marginBottom:20}}} placeholder="🔍 Search products…" value={search} onChange={e=>setSearch(e.target.value)} />

      <div style={{background:"#fff",borderRadius:16,overflow:"hidden",border:"1.5px solid #dcfce7"}}>
        <table style={{width:"100%",borderCollapse:"collapse"}}>
          <thead>
            <tr style={{background:"#f0fdf4"}}>
              {["Product","Category","Price","Stock","Actions"].map(h => (
                <th key={h} style={{padding:"12px 16px",textAlign:"left",fontSize:12,fontWeight:700,color:"#6b7280",letterSpacing:.5,borderBottom:"1.5px solid #dcfce7"}}>{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} style={{borderBottom:"1px solid #f0fdf4"}}>
                <td style={{padding:"12px 16px",display:"flex",gap:10,alignItems:"center"}}>
                  <span style={{fontSize:28}}>{p.image}</span>
                  <div>
                    <div style={{fontWeight:600,color:"#14532d"}}>{p.name}</div>
                    <div style={{fontSize:11,color:"#9ca3af"}}>{p.desc.slice(0,40)}…</div>
                  </div>
                </td>
                <td style={{padding:"12px 16px"}}><Badge>{p.category}</Badge></td>
                <td style={{padding:"12px 16px",fontWeight:700,color:"#16a34a"}}>{fmt(p.price)}</td>
                <td style={{padding:"12px 16px"}}><Badge color={p.qty<20?"#ef4444":p.qty<50?"#f59e0b":"#22c55e"}>{p.qty}</Badge></td>
                <td style={{padding:"12px 16px"}}>
                  <button onClick={() => del(p.id)} style={{...css.btn("danger"),...{padding:"6px 14px",fontSize:12}}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── ADMIN ORDERS PAGE ──
function AdminOrdersPage({ orders }) {
  const allOrders = [...ORDERS_DEMO, ...orders];
  const [filter, setFilter] = useState("all");
  const filtered = allOrders.filter(o => filter==="all" || o.status===filter);

  return (
    <div style={css.page}>
      <h1 style={css.h1}>Order Management</h1>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:24}}>
        {["all",...STATUS_STEPS].map(s => (
          <button key={s} onClick={() => setFilter(s)} style={{background:filter===s?"#16a34a":"#fff",color:filter===s?"#fff":"#14532d",border:"1.5px solid "+(filter===s?"#16a34a":"#bbf7d0"),borderRadius:99,padding:"6px 16px",cursor:"pointer",fontWeight:600,fontSize:13}}>
            {s==="all"?"All Orders":STATUS_LABEL[s]}
          </button>
        ))}
      </div>
      {filtered.map(o => (
        <div key={o.id} style={{background:"#fff",borderRadius:14,padding:"16px 20px",marginBottom:12,display:"flex",justifyContent:"space-between",alignItems:"center",border:"1.5px solid #dcfce7"}}>
          <div style={{display:"flex",gap:16,alignItems:"center"}}>
            <div>
              <div style={{fontWeight:800,color:"#14532d"}}>{o.id}</div>
              <div style={{fontSize:12,color:"#9ca3af"}}>{o.date} · {o.items.length} items</div>
            </div>
          </div>
          <div style={{display:"flex",gap:12,alignItems:"center"}}>
            <span style={{fontWeight:700,color:"#16a34a"}}>{fmt(o.total)}</span>
            <Badge color={STATUS_COLOR[o.status]}>{STATUS_LABEL[o.status]}</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── ADMIN DRIVERS PAGE ──
function AdminDriversPage() {
  const drivers = [
    { id:1, name:"Ramesh Kumar",  phone:"9876543210", orders:8, status:"active",  area:"Nashik West" },
    { id:2, name:"Sunil Patil",   phone:"9123456789", orders:5, status:"active",  area:"Nashik East" },
    { id:3, name:"Anil Sawant",   phone:"9988776655", orders:0, status:"offline", area:"Nashik Road" },
    { id:4, name:"Deepak More",   phone:"9870123456", orders:3, status:"active",  area:"Gangapur" },
  ];
  return (
    <div style={css.page}>
      <h1 style={css.h1}>Delivery Drivers</h1>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:16}}>
        {drivers.map(d => (
          <div key={d.id} style={{background:"#fff",borderRadius:14,padding:20,border:"1.5px solid #dcfce7",boxShadow:"0 2px 8px #14532d0a"}}>
            <div style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
              <div style={{width:48,height:48,borderRadius:99,background:"linear-gradient(135deg,#16a34a,#22c55e)",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontWeight:800,fontSize:20}}>
                {d.name[0]}
              </div>
              <div>
                <div style={{fontWeight:700,color:"#14532d"}}>{d.name}</div>
                <div style={{fontSize:12,color:"#6b7280"}}>📞 {d.phone}</div>
              </div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:8}}>
              <span style={{color:"#6b7280"}}>Area</span>
              <span style={{fontWeight:600,color:"#14532d"}}>{d.area}</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:12}}>
              <span style={{color:"#6b7280"}}>Active Orders</span>
              <span style={{fontWeight:700,color:"#16a34a"}}>{d.orders}</span>
            </div>
            <Badge color={d.status==="active"?"#22c55e":"#9ca3af"}>
              {d.status==="active"?"🟢 Active":"⚫ Offline"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState(PRODUCTS);
  const [orders, setOrders] = useState([]);

  const addToCart = (product) => {
    if (!user) { setPage("login"); return; }
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? {...i, qty: i.qty+1} : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const addOrder = (order) => setOrders(prev => [order, ...prev]);

  const renderPage = () => {
    switch (page) {
      case "home":     return <HomePage setPage={setPage} products={products} />;
      case "products": return <ProductsPage products={products} addToCart={addToCart} />;
      case "cart":     return <CartPage cart={cart} setCart={setCart} setPage={setPage} />;
      case "checkout": return user ? <CheckoutPage cart={cart} setCart={setCart} setPage={setPage} user={user} addOrder={addOrder} /> : <LoginPage setUser={setUser} setPage={setPage} />;
      case "orders":   return <OrdersPage orders={orders} />;
      case "profile":  return user ? <ProfilePage user={user} setUser={setUser} /> : <LoginPage setUser={setUser} setPage={setPage} />;
      case "login":    return <LoginPage setUser={setUser} setPage={setPage} />;
      case "dashboard":return <AdminDashboard products={products} setProducts={setProducts} orders={orders} />;
      case "admin-products": return <AdminProducts products={products} setProducts={setProducts} />;
      case "admin-orders":   return <AdminOrdersPage orders={orders} />;
      case "drivers":  return <AdminDriversPage />;
      default:         return <HomePage setPage={setPage} products={products} />;
    }
  };

  // Admin nav overrides
  const navPage = (p) => {
    if (p === "products" && user?.role === "admin") setPage("admin-products");
    else if (p === "orders" && user?.role === "admin") setPage("admin-orders");
    else setPage(p);
  };

  const activePage = ["admin-products","admin-orders"].includes(page)
    ? page === "admin-products" ? "products" : "orders"
    : page;

  return (
    <div style={css.app}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      <Navbar page={activePage} setPage={navPage} cartCount={cart.reduce((s,i)=>s+i.qty,0)} user={user} setUser={setUser} />
      {renderPage()}

      {/* Footer */}
      <footer style={{background:"#14532d",color:"#bbf7d0",padding:"32px 24px",marginTop:64,textAlign:"center"}}>
        <div style={{fontFamily:"'Playfair Display',Georgia,serif",fontSize:22,marginBottom:8,color:"#dcfce7"}}>🛒 FreshMart</div>
        <p style={{fontSize:13,color:"#86efac",margin:0}}>Fresh groceries delivered in under 2 hours ·</p>
        <p style={{fontSize:11,color:"#4ade80",marginTop:8}}>© 2026 FreshMart · All rights reserved</p>
      </footer>
    </div>
  );
}
