import { useState, useEffect, useRef, useCallback } from "react";
import { PRODUCTS, CATEGORIES, MARQUEE_ITEMS } from "./products.jsx";


// ─── Petals ───────────────────────────────────────────────
function Petals() {
  const petals = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left:  `${Math.random() * 100}%`,
    size:  6 + Math.random() * 8,
    color: Math.random() > 0.5 ? "#f2d4d7" : "#e8c4c8",
    duration: `${10 + Math.random() * 14}s`,
    delay:    `${Math.random() * 12}s`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal-shape absolute animate-fall opacity-0"
          style={{
            left: p.left,
            top: "-20px",
            width:  p.size,
            height: p.size * 1.4,
            background: p.color,
            animationDuration: p.duration,
            animationDelay:    p.delay,
          }}
        />
      ))}
    </div>
  );
}

// ─── Toast ────────────────────────────────────────────────
function Toast({ message, visible }) {
  return (
    <div
      className={`fixed bottom-8 left-1/2 z-50 whitespace-nowrap rounded-full bg-velvet px-6 py-2.5 text-sm text-white shadow-xl transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20 pointer-events-none"
      }`}
      style={{ transform: visible ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(80px)" }}
    >
      {message}
    </div>
  );
}

// ─── Header ───────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 flex h-16 items-center justify-between px-6 md:px-10 transition-all duration-300 animate-slideDown ${
        scrolled
          ? "bg-cream/90 backdrop-blur-lg shadow-sm border-b border-blush"
          : "bg-cream/70 backdrop-blur-sm"
      }`}
    >
      {/* Logo */}
      <a href="#" className="flex items-center gap-2 no-underline">
        <span className="w-2 h-2 rounded-full bg-gold inline-block" />
        <span className="font-playfair text-xl font-semibold text-velvet tracking-wide">
          Velvet<em className="text-rose not-italic">Home</em>Finds
        </span>
      </a>

      {/* Nav */}
      <nav className="hidden md:flex gap-8">
        {["Shop", "Kitchen", "Décor", "About"].map((item) => (
          <a
            key={item}
            href={item === "About" ? "#about" : "#products"}
            className="relative text-xs font-medium uppercase tracking-widest text-muted no-underline transition-colors hover:text-rose
              after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-rose after:transition-all after:duration-300 hover:after:w-full"
          >
            {item}
          </a>
        ))}
      </nav>

      {/* Pinterest CTA */}
      <a
        href="https://pinterest.com"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 rounded-full bg-velvet px-4 py-2 text-xs font-medium text-white tracking-wide transition-all hover:bg-rose hover:scale-105 no-underline"
      >
        <svg className="w-3.5 h-3.5 fill-white" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
        </svg>
        Pinterest
      </a>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative overflow-hidden min-h-[88vh] flex items-center px-6 md:px-16 py-20"
      style={{ background: "linear-gradient(135deg,#fdf6f0 0%,#f2d4d7 45%,#e8b8bf 100%)" }}>

      {/* Decorative orb */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full animate-pulse2 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,114,122,.22) 0%, transparent 70%)" }} />

      {/* Content */}
      <div className="relative z-10 max-w-xl">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-rose shadow mb-6 animate-fadeUp">
          <svg className="w-3.5 h-3.5 fill-rose" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          Handpicked by Women, for Women
        </div>

        <h1 className="font-playfair text-5xl md:text-7xl leading-none text-velvet mb-5"
          style={{ animationDelay: ".1s" }}>
          Your Home<br />
          Deserves{" "}
          <em className="text-rose not-italic">Something<br />Beautiful</em>
        </h1>

        <p className="text-muted text-base leading-relaxed max-w-md mb-8" style={{ animationDelay: ".2s" }}>
          Discover curated kitchen gems and home décor that turn everyday spaces into something magical — all shoppable directly on Amazon.
        </p>

        <div className="flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
          <a href="#products"
            className="rounded-full bg-velvet px-7 py-3 text-sm font-medium text-white no-underline shadow-lg transition-all hover:-translate-y-0.5 hover:bg-rose hover:shadow-xl">
            Shop the Edit ✨
          </a>
          <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer"
            className="rounded-full border-2 border-velvet px-7 py-3 text-sm font-medium text-velvet no-underline transition-all hover:bg-velvet hover:text-white hover:-translate-y-0.5">
            Follow on Pinterest
          </a>
        </div>
      </div>

      {/* Floating badges – hidden on mobile */}
      <div className="absolute right-8 bottom-12 hidden lg:flex flex-col gap-3">
        {[
          { icon: "💖", text: "4,800+ Wishlist saves"   },
          { icon: "⭐", text: "Amazon verified picks"   },
          { icon: "🌸", text: "Updated every week"      },
        ].map((b) => (
          <div key={b.text}
            className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-sm font-medium text-ink shadow-md backdrop-blur">
            <span className="text-lg">{b.icon}</span>
            {b.text}
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── Marquee ──────────────────────────────────────────────
function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden bg-velvet py-3 my-0">
      <div className="flex gap-10 animate-marquee whitespace-nowrap text-xs font-medium uppercase tracking-widest text-blush items-center">
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-10 shrink-0">
            {t}
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Category Pills ───────────────────────────────────────
function CategoryPills({ active, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-2.5 px-6 py-8">
      {CATEGORIES.map((c) => (
        <button
          key={c.key}
          onClick={() => onChange(c.key)}
          className={`rounded-full border px-5 py-2 text-sm font-medium transition-all select-none whitespace-nowrap
            ${active === c.key
              ? "bg-velvet text-white border-velvet shadow-md -translate-y-0.5"
              : "bg-white border-blush text-muted hover:bg-velvet hover:text-white hover:border-velvet hover:-translate-y-0.5"
            }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

// ─── Star Rating ──────────────────────────────────────────
function Stars({ rating, reviews }) {
  return (
    <div className="flex items-center gap-1 text-xs">
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < rating ? "text-gold" : "text-blush"}>★</span>
      ))}
      <span className="text-muted ml-1">({reviews.toLocaleString()})</span>
    </div>
  );
}

// ─── Product Card ─────────────────────────────────────────
function ProductCard({ product, onWishlist, isLiked, delay }) {
  const BADGE_COLORS = {
    "Bestseller": "bg-rose text-white",
    "New":        "bg-gold text-white",
    "Trending":   "bg-velvet text-white",
    "Popular":    "bg-rose text-white",
    "Fan Fave":   "bg-velvet text-white",
    "Gift Idea":  "bg-gold text-white",
  };

  return (
    <div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 animate-fadeUp"
      style={{ animationDelay: `${delay}s`, animationFillMode: "both" }}
    >
      {/* Image */}
      <div className="relative overflow-hidden bg-warm h-52">
        <img
          src={product.img}
          alt={product.title}
          loading="lazy"
          className="card-img w-full h-full object-cover"
        />

        {/* Badge */}
        {product.badge && (
          <span className={`absolute top-3 left-3 rounded-full px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider ${BADGE_COLORS[product.badge] ?? "bg-rose text-white"}`}>
            {product.badge}
          </span>
        )}

        {/* Wishlist heart */}
        <button
          onClick={() => onWishlist(product.id)}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center border-0 transition-all hover:scale-110 hover:bg-blush"
        >
          <svg
            className={`w-4 h-4 stroke-rose transition-all ${isLiked ? "fill-rose" : "fill-none"}`}
            viewBox="0 0 24 24" strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="text-[10px] font-bold uppercase tracking-widest text-rose mb-1.5">{product.category}</p>
        <h3 className="font-playfair text-base text-ink leading-snug mb-2">{product.title}</h3>
        <p className="text-xs text-muted leading-relaxed line-clamp-2 mb-3">{product.desc}</p>

        <div className="flex items-center justify-between mb-4">
          <span className="font-playfair text-xl font-semibold text-velvet">{product.price}</span>
          <Stars rating={product.rating} reviews={product.reviews} />
        </div>

        {/* Amazon button */}
        <a
          href={product.amazonUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="btn-shine relative flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-medium text-white no-underline transition-all hover:-translate-y-0.5 hover:shadow-lg overflow-hidden"
          style={{ background: "linear-gradient(135deg,#7a3d4a,#c9727a)" }}
        >
          <svg className="w-4 h-4 fill-white relative z-10" viewBox="0 0 24 24">
            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
            <polyline points="13 2 13 9 20 9" style={{ fill: "none", stroke: "white", strokeWidth: 2 }} />
          </svg>
          <span className="relative z-10">Shop on Amazon →</span>
        </a>
      </div>
    </div>
  );
}

// ─── Products Section ─────────────────────────────────────
function ProductsSection({ liked, onWishlist }) {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all"
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="px-4 md:px-10 pb-20">
      {/* Heading */}
      <div className="text-center py-4 pb-2">
        <h2 className="font-playfair text-4xl md:text-5xl text-velvet">
          The <em className="text-rose not-italic">Velvet Edit</em>
        </h2>
        <p className="text-muted mt-2 text-sm max-w-xs mx-auto">
          Everything we'd fill our own homes with — all shoppable on Amazon.
        </p>
      </div>

      <CategoryPills active={activeCategory} onChange={setActiveCategory} />

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-7xl mx-auto">
        {filtered.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            onWishlist={onWishlist}
            isLiked={liked.has(p.id)}
            delay={i * 0.055}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-muted py-16 text-sm">No products in this category yet — check back soon! 🌸</p>
      )}
    </section>
  );
}

// ─── Why Strip ────────────────────────────────────────────
function WhyStrip() {
  const items = [
    { icon: "🛍️", title: "Curated Picks",   desc: "Every product personally selected for quality & beauty" },
    { icon: "⚡", title: "Amazon Fast",      desc: "Prime-eligible products for quick, reliable delivery"   },
    { icon: "💸", title: "Best Value",       desc: "Gorgeous finds that won't break your budget"            },
    { icon: "🌸", title: "Updated Weekly",   desc: "Fresh finds every week — pin us to stay in the loop!"  },
  ];
  return (
    <div className="flex flex-wrap justify-center gap-10 px-6 py-14 bg-warm border-y border-blush">
      {items.map((it) => (
        <div key={it.title} className="text-center max-w-[150px]">
          <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center text-xl mx-auto mb-3">
            {it.icon}
          </div>
          <h4 className="font-playfair text-sm text-velvet mb-1">{it.title}</h4>
          <p className="text-[11px] text-muted leading-relaxed">{it.desc}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Newsletter ───────────────────────────────────────────
function Newsletter({ showToast }) {
  const [email, setEmail] = useState("");

  const subscribe = () => {
    if (!email.includes("@")) { showToast("💌 Please enter a valid email"); return; }
    showToast("💌 You're on the list! Welcome!");
    setEmail("");
  };

  return (
    <section className="relative overflow-hidden text-center px-6 py-20"
      style={{ background: "linear-gradient(135deg,#f2d4d7,#fdf6f0)" }}>
      <div className="absolute top-[-40px] right-[-40px] text-[20rem] text-soft opacity-20 leading-none pointer-events-none select-none">✿</div>

      <h2 className="font-playfair text-3xl md:text-4xl text-velvet mb-2 relative z-10">
        Never Miss a <em className="text-rose not-italic">Beautiful Find</em> 🌷
      </h2>
      <p className="text-muted mb-7 text-sm relative z-10">Get our weekly curated picks straight to your inbox</p>

      <div className="flex flex-wrap justify-center gap-3 relative z-10">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && subscribe()}
          placeholder="your@email.com"
          className="w-64 rounded-full border-2 border-soft bg-white px-5 py-2.5 text-sm outline-none focus:border-rose transition-colors"
        />
        <button
          onClick={subscribe}
          className="rounded-full bg-velvet px-7 py-2.5 text-sm font-medium text-white transition-all hover:bg-rose hover:scale-105 border-0"
        >
          Subscribe
        </button>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────
function Footer() {
  return (
    <footer id="about" className="bg-velvet text-blush px-6 md:px-12 pt-12 pb-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Brand */}
        <div>
          <span className="font-playfair text-xl font-semibold text-blush">
            Velvet<em className="text-soft not-italic">Home</em>Finds
          </span>
          <p className="text-xs text-blush/50 mt-3 leading-relaxed">
            Curated home & kitchen finds for women who love beautiful spaces. All links are Amazon affiliate links — we earn a small commission at no extra cost to you. Thank you for supporting us! 💕
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h5 className="font-playfair text-base text-white mb-4">Shop By Room</h5>
          <ul className="space-y-2 text-xs text-blush/60 list-none p-0">
            {["Kitchen & Cooking","Living Room","Bedroom","Bathroom & Spa","Dining Room"].map((l) => (
              <li key={l}><a href="#products" className="hover:text-gold transition-colors no-underline">{l}</a></li>
            ))}
          </ul>
        </div>

        {/* Connect */}
        <div>
          <h5 className="font-playfair text-base text-white mb-4">Connect</h5>
          <ul className="space-y-2 text-xs text-blush/60 list-none p-0">
            {[
              { label: "Pinterest ↗",          href: "https://pinterest.com" },
              { label: "About VelvetHomeFinds", href: "#"                    },
              { label: "Affiliate Disclosure",  href: "#"                    },
              { label: "Privacy Policy",        href: "#"                    },
            ].map((l) => (
              <li key={l.label}>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer" className="hover:text-gold transition-colors no-underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 border-t border-white/10 pt-5 flex flex-wrap justify-between items-center gap-2 text-[11px] text-blush/40 max-w-6xl mx-auto">
        <p>© 2025 VelvetHomeFinds. All rights reserved.</p>
        <p>Affiliate Disclosure: We earn from qualifying Amazon purchases</p>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────
export default function App() {
  const [liked, setLiked] = useState(new Set());
  const [toast, setToast] = useState({ visible: false, msg: "" });
  const toastTimer = useRef(null);

  const showToast = useCallback((msg) => {
    clearTimeout(toastTimer.current);
    setToast({ visible: true, msg });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2600);
  }, []);

  const handleWishlist = useCallback((id) => {
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast("💔 Removed from wishlist"); }
      else              { next.add(id);    showToast("💖 Added to wishlist!");      }
      return next;
    });
  }, [showToast]);

  return (
    <>
      <Petals />
      <Toast message={toast.msg} visible={toast.visible} />

      <div className="relative z-10">
        <Header />
        <Hero />
        <Marquee />
        <ProductsSection liked={liked} onWishlist={handleWishlist} />
        <WhyStrip />
        <Newsletter showToast={showToast} />
        <Footer />
      </div>
    </>
  );
}
