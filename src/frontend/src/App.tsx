import { Skeleton } from "@/components/ui/skeleton";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChevronDown, Instagram, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { Product } from "./backend";
import {
  Category,
  useBrandInfo,
  useProductsByCategory,
} from "./hooks/useQueries";

const queryClient = new QueryClient();

const IMAGE_MAP: Record<string, string> = {
  "frame-black": "/assets/generated/frame-black.dim_800x800.jpg",
  "frame-oak": "/assets/generated/frame-oak.dim_800x800.jpg",
  "frame-white": "/assets/generated/frame-white.dim_800x800.jpg",
  "frame-gold": "/assets/generated/frame-gold.dim_800x800.jpg",
  "frame-acrylic": "/assets/generated/frame-acrylic.dim_800x800.jpg",
  "frame-collage": "/assets/generated/frame-collage.dim_800x800.jpg",
  "frame-polaroid": "/assets/generated/frame-polaroid.dim_800x800.jpg",
  "frame-shadowbox": "/assets/generated/frame-shadowbox.dim_800x800.jpg",
  "frame-a4-certificate":
    "/assets/generated/frame-a4-certificate.dim_800x800.jpg",
  "frame-led": "/assets/generated/frame-led.dim_800x800.jpg",
  "frame-couple": "/assets/generated/frame-couple.dim_800x800.jpg",
  "frame-vintage-wood": "/assets/generated/frame-vintage-wood.dim_800x800.jpg",
  "frame-rope-hanging": "/assets/generated/frame-rope-hanging.dim_800x800.jpg",
  "frame-baby": "/assets/generated/frame-baby.dim_800x800.jpg",
  "print-botanical": "/assets/generated/print-botanical.dim_800x1000.jpg",
  "print-abstract": "/assets/generated/print-abstract.dim_800x1000.jpg",
  "print-quote": "/assets/generated/print-quote.dim_800x1000.jpg",
  "print-landscape": "/assets/generated/print-landscape.dim_800x1000.jpg",
  "print-lineart": "/assets/generated/print-lineart.dim_800x1000.jpg",
  "print-islamic": "/assets/generated/print-islamic.dim_800x1000.jpg",
  "print-floral": "/assets/generated/print-floral.dim_800x1000.jpg",
  "print-canvas-sunset":
    "/assets/generated/print-canvas-sunset.dim_800x800.jpg",
  "gallery-wall": "/assets/generated/gallery-wall.dim_1200x800.jpg",
  "gallery-wall-9": "/assets/generated/gallery-wall-9.dim_1200x800.jpg",
  "gallery-wall-3": "/assets/generated/gallery-wall-3.dim_1200x800.jpg",
  "gift-set": "/assets/generated/gift-set.dim_800x800.jpg",
  "gift-set-premium": "/assets/generated/gift-set-premium.dim_800x800.jpg",
};

// priceCents stores price in BDT (Bangladeshi Taka) as bigint
const FALLBACK_PRODUCTS: Product[] = [
  // ── Frames ────────────────────────────────────────────────
  {
    name: "Matte Black Frame",
    description:
      "A refined matte black frame with clean lines. Available in A4, A3, and 8x10 sizes. Perfect for modern and contemporary spaces.",
    imageKey: "frame-black",
    category: Category.frames,
    priceCents: 180n,
  },
  {
    name: "Natural Oak Frame",
    description:
      "Warm-toned oak wood with a satin finish. Sustainably sourced, handcrafted to highlight the natural grain. Multiple sizes available.",
    imageKey: "frame-oak",
    category: Category.frames,
    priceCents: 250n,
  },
  {
    name: "Gallery White Frame",
    description:
      "A classic white frame that complements any print beautifully. Ideal for creating bright, gallery-style displays at home.",
    imageKey: "frame-white",
    category: Category.frames,
    priceCents: 160n,
  },
  {
    name: "Gold Metal Frame",
    description:
      "A luxurious gold-finish metal frame that adds elegance to any room. Perfect for portraits, art prints, and certificates.",
    imageKey: "frame-gold",
    category: Category.frames,
    priceCents: 320n,
  },
  {
    name: "Floating Acrylic Frame",
    description:
      "A sleek clear acrylic floating frame that gives your artwork a borderless, modern look. Very easy to hang and clean.",
    imageKey: "frame-acrylic",
    category: Category.frames,
    priceCents: 280n,
  },
  {
    name: "6-Slot Collage Frame",
    description:
      "A multi-opening collage frame with 6 slots for your favourite photos. Perfect for telling your story on the wall.",
    imageKey: "frame-collage",
    category: Category.frames,
    priceCents: 390n,
  },
  {
    name: "Polaroid Frame Set",
    description:
      "Charming mini polaroid-style frames with a classic white border. Display your memories in the most aesthetic way.",
    imageKey: "frame-polaroid",
    category: Category.frames,
    priceCents: 150n,
  },
  {
    name: "Deep Shadow Box Frame",
    description:
      "A deep shadow box frame for displaying 3D keepsakes — dried flowers, medals, letters, and cherished mementos.",
    imageKey: "frame-shadowbox",
    category: Category.frames,
    priceCents: 420n,
  },
  {
    name: "A4 Certificate Frame",
    description:
      "A professional A4 certificate frame with a black and gold trim border. Perfect for diplomas, awards, and achievements.",
    imageKey: "frame-a4-certificate",
    category: Category.frames,
    priceCents: 200n,
  },
  {
    name: "LED Light Frame",
    description:
      "A modern LED border photo frame with warm glowing fairy lights. Creates a magical atmosphere in any bedroom or living space.",
    imageKey: "frame-led",
    category: Category.frames,
    priceCents: 550n,
  },
  {
    name: "Couple Photo Frame",
    description:
      "A romantic decorative frame with heart accents. Perfect for couples, anniversaries, and wedding gifts.",
    imageKey: "frame-couple",
    category: Category.frames,
    priceCents: 220n,
  },
  {
    name: "Vintage Wooden Frame",
    description:
      "A rustic vintage frame with a distressed wood finish and aged aesthetic. Adds warmth and character to any wall.",
    imageKey: "frame-vintage-wood",
    category: Category.frames,
    priceCents: 340n,
  },
  {
    name: "Boho Rope Hanging Frame",
    description:
      "A stylish set of 4 rope hanging frames with clothespins. Bohemian and natural, perfect for displaying photos and postcards.",
    imageKey: "frame-rope-hanging",
    category: Category.frames,
    priceCents: 290n,
  },
  {
    name: "Baby Memory Frame",
    description:
      "An adorable baby photo frame with teddy bear and star decorations in soft pastel tones. A perfect gift for new parents.",
    imageKey: "frame-baby",
    category: Category.frames,
    priceCents: 260n,
  },
  // ── Prints ────────────────────────────────────────────────
  {
    name: "Botanical Study Print",
    description:
      "A soft watercolor botanical illustration in muted sage, dusty rose, and warm cream. Printed on 300gsm fine art paper.",
    imageKey: "print-botanical",
    category: Category.prints,
    priceCents: 180n,
  },
  {
    name: "Abstract Terrain Print",
    description:
      "Warm terracotta and charcoal organic shapes evoking aerial landscapes. A bold statement piece for any room.",
    imageKey: "print-abstract",
    category: Category.prints,
    priceCents: 180n,
  },
  {
    name: "Minimalist Quote Print",
    description:
      "An elegant typography print with a meaningful quote on premium cream paper. Timeless, clean, and always relevant.",
    imageKey: "print-quote",
    category: Category.prints,
    priceCents: 150n,
  },
  {
    name: "Mountain Landscape Print",
    description:
      "A serene misty mountain landscape in soft pastel tones. Brings calm and a sense of wonder to any space.",
    imageKey: "print-landscape",
    category: Category.prints,
    priceCents: 200n,
  },
  {
    name: "Line Art Portrait Print",
    description:
      "A striking single continuous-line drawing of a woman's silhouette. Minimal, modern, and unmistakably artistic.",
    imageKey: "print-lineart",
    category: Category.prints,
    priceCents: 160n,
  },
  {
    name: "Islamic Geometric Art Print",
    description:
      "A stunning Islamic geometric pattern with intricate arabesque detail in gold and teal. Ideal for home and office walls.",
    imageKey: "print-islamic",
    category: Category.prints,
    priceCents: 220n,
  },
  {
    name: "Wildflower Floral Print",
    description:
      "Delicate wildflowers in soft pink and sage green in a gentle watercolor style. Fresh, feminine, and full of life.",
    imageKey: "print-floral",
    category: Category.prints,
    priceCents: 170n,
  },
  {
    name: "Sunset Canvas Print",
    description:
      "An abstract sunset in warm orange, pink, and purple gradient on stretched canvas. Ready to hang, no frame needed.",
    imageKey: "print-canvas-sunset",
    category: Category.prints,
    priceCents: 350n,
  },
  // ── Gallery Sets ──────────────────────────────────────────
  {
    name: "Gallery Wall Set (3-piece)",
    description:
      "A starter 3-piece matching frame and print set. Perfect for smaller walls and beginners creating their first gallery wall.",
    imageKey: "gallery-wall-3",
    category: Category.gallerySets,
    priceCents: 480n,
  },
  {
    name: "Gallery Wall Set (5-piece)",
    description:
      "A curated 5-piece coordinated frames and prints set, thoughtfully sized for a balanced gallery wall arrangement.",
    imageKey: "gallery-wall",
    category: Category.gallerySets,
    priceCents: 750n,
  },
  {
    name: "Gallery Wall Set (9-piece)",
    description:
      "A complete 9-piece gallery wall kit with mixed frame sizes and coordinated art prints. Transform any blank wall instantly.",
    imageKey: "gallery-wall-9",
    category: Category.gallerySets,
    priceCents: 1299n,
  },
  // ── Gifts ─────────────────────────────────────────────────
  {
    name: "Curator's Gift Set",
    description:
      "A beautifully packaged gift set with two frames and two limited-edition prints. The perfect present for art lovers.",
    imageKey: "gift-set",
    category: Category.gifts,
    priceCents: 550n,
  },
  {
    name: "Premium Gallery Gift Set",
    description:
      "A luxurious 4-piece gallery gift set featuring gold frames and exclusive prints, wrapped and ready to give.",
    imageKey: "gift-set-premium",
    category: Category.gifts,
    priceCents: 899n,
  },
];

const CATEGORY_LABELS: Record<string, string> = {
  frames: "Frames",
  prints: "Prints",
  gallerySets: "Gallery Sets",
  gifts: "Gifts",
};

type FilterTab = "all" | Category;

// priceCents is reused to store price in BDT (Taka)
function formatBDT(taka: bigint): string {
  return `৳${taka.toLocaleString()}`;
}

function getProductImage(imageKey: string): string {
  return IMAGE_MAP[imageKey] ?? "/assets/generated/frame-black.dim_800x800.jpg";
}

// ── Navbar ────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16 lg:h-20">
        <a
          href="#top"
          className="font-display text-xl lg:text-2xl tracking-[0.15em] text-foreground"
        >
          FRAMEOLOGY
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a
            data-ocid="nav.link"
            href="#collections"
            className="font-body text-sm tracking-widest uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            Collections
          </a>
          <a
            data-ocid="nav.link"
            href="#about"
            className="font-body text-sm tracking-widest uppercase text-foreground/70 hover:text-foreground transition-colors"
          >
            About
          </a>
          <a
            data-ocid="nav.shop_button"
            href="#collections"
            className="font-body text-sm tracking-widest uppercase border border-foreground px-5 py-2.5 hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Shop
          </a>
        </nav>

        <button
          type="button"
          className="md:hidden p-2 text-foreground"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-5 flex flex-col gap-1.5">
            <span
              className={`block h-px bg-foreground transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-px bg-foreground transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-px bg-foreground transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-background border-t border-border"
          >
            <nav className="flex flex-col px-6 py-6 gap-5">
              <a
                data-ocid="nav.link"
                href="#collections"
                className="font-body text-sm tracking-widest uppercase"
              >
                Collections
              </a>
              <a
                data-ocid="nav.link"
                href="#about"
                className="font-body text-sm tracking-widest uppercase"
              >
                About
              </a>
              <a
                data-ocid="nav.shop_button"
                href="#collections"
                className="font-body text-sm tracking-widest uppercase border border-foreground inline-block px-5 py-2.5 text-center hover:bg-foreground hover:text-background transition-all duration-300"
              >
                Shop
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ── Hero ──────────────────────────────────────────────────
function Hero({ tagline }: { tagline?: string }) {
  return (
    <section
      id="top"
      className="relative h-screen min-h-[600px] flex items-end pb-24 overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-lifestyle.dim_1600x900.jpg"
          alt="Frameology lifestyle"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/10 to-transparent" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-white/70 mb-4">
            Art Prints & Premium Frames
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-[0.95] mb-8">
            {tagline ?? "Frame Your World."}
          </h1>
          <a
            data-ocid="hero.primary_button"
            href="#collections"
            className="inline-flex items-center gap-3 font-body text-sm tracking-widest uppercase bg-white text-foreground px-8 py-4 hover:bg-foreground hover:text-white transition-all duration-300"
          >
            Browse Collection
            <ChevronDown className="w-3.5 h-3.5 -rotate-90" />
          </a>
        </motion.div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}

// ── Product Card ──────────────────────────────────────────
function ProductCard({
  product,
  index,
  onClick,
}: { product: Product; index: number; onClick: () => void }) {
  const markerIndex = index + 1;
  return (
    <motion.article
      data-ocid={`product.item.${markerIndex}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      className="product-card cursor-pointer group"
      onClick={onClick}
      onKeyDown={(e) => e.key === "Enter" && onClick()}
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative overflow-hidden bg-muted aspect-[4/5]">
        <img
          src={getProductImage(product.imageKey)}
          alt={product.name}
          className="product-img w-full h-full object-cover"
        />
        <div className="overlay absolute inset-0 bg-foreground/40 flex items-center justify-center">
          <span className="font-body text-xs tracking-[0.25em] uppercase text-white border border-white px-5 py-3">
            View Details
          </span>
        </div>
        <div className="absolute top-3 left-3">
          <span className="font-body text-[10px] tracking-widest uppercase bg-background/90 text-foreground px-2.5 py-1">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
        </div>
      </div>
      <div className="pt-4 pb-2">
        <h3 className="font-display text-base text-foreground mb-1">
          {product.name}
        </h3>
        <p className="font-body text-sm font-semibold text-foreground">
          {formatBDT(product.priceCents)}
        </p>
      </div>
    </motion.article>
  );
}

// ── Collections ───────────────────────────────────────────
function Collections() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const { data: products, isLoading } = useProductsByCategory(activeTab);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const displayProducts =
    products && products.length > 0
      ? products
      : FALLBACK_PRODUCTS.filter(
          (p) => activeTab === "all" || p.category === activeTab,
        );

  const tabs: { label: string; value: FilterTab }[] = [
    { label: "All", value: "all" },
    { label: "Frames", value: Category.frames },
    { label: "Prints", value: Category.prints },
    { label: "Gallery Sets", value: Category.gallerySets },
    { label: "Gifts", value: Category.gifts },
  ];

  return (
    <section
      id="collections"
      className="py-24 lg:py-36 px-6 lg:px-12 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
          Collections
        </p>
        <h2 className="font-display text-4xl lg:text-5xl text-foreground">
          Every Piece, Curated.
        </h2>
      </motion.div>

      <div className="flex flex-wrap gap-2 mb-12">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.value}
            data-ocid="collections.tab"
            onClick={() => setActiveTab(tab.value)}
            className={`font-body text-xs tracking-[0.2em] uppercase px-5 py-2.5 border transition-all duration-200 ${
              activeTab === tab.value
                ? "bg-foreground text-background border-foreground"
                : "bg-transparent text-muted-foreground border-border hover:border-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div
          data-ocid="product.loading_state"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <div key={i}>
              <Skeleton className="aspect-[4/5] w-full" />
              <Skeleton className="h-4 w-2/3 mt-4" />
              <Skeleton className="h-3 w-1/4 mt-2" />
            </div>
          ))}
        </div>
      ) : displayProducts.length === 0 ? (
        <div data-ocid="product.empty_state" className="text-center py-24">
          <p className="font-body text-muted-foreground tracking-wider">
            No products in this collection yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {displayProducts.map((product, i) => (
            <ProductCard
              key={`${product.name}-${i}`}
              product={product}
              index={i}
              onClick={() => setSelectedProduct(product)}
            />
          ))}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}

// ── Product Modal ─────────────────────────────────────────
function ProductModal({
  product,
  onClose,
}: { product: Product | null; onClose: () => void }) {
  useEffect(() => {
    if (product) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          data-ocid="product.modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            type="button"
            className="absolute inset-0 bg-foreground/50 backdrop-blur-sm w-full h-full cursor-default"
            onClick={onClose}
            aria-label="Close modal"
          />

          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 10 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative z-10 bg-background max-w-3xl w-full max-h-[90vh] overflow-auto shadow-modal grid md:grid-cols-2"
          >
            <div className="bg-muted overflow-hidden aspect-square md:aspect-auto">
              <img
                src={getProductImage(product.imageKey)}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <button
                  type="button"
                  data-ocid="product.close_button"
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 hover:bg-muted transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="font-body text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                  {CATEGORY_LABELS[product.category] ?? product.category}
                </span>
                <h2 className="font-display text-2xl lg:text-3xl text-foreground mt-2 mb-2">
                  {product.name}
                </h2>
                <p className="font-display text-2xl text-foreground mb-5">
                  {formatBDT(product.priceCents)}
                </p>
                <p className="font-body text-sm leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
              <div className="mt-8">
                <a
                  href="https://www.instagram.com/frameology10"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="product.primary_button"
                  className="w-full font-body text-sm tracking-widest uppercase bg-foreground text-background py-4 hover:bg-foreground/80 transition-colors flex items-center justify-center gap-3"
                >
                  <Instagram className="w-4 h-4" />
                  Order via Instagram
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── About ─────────────────────────────────────────────────
function About({ about }: { about?: string }) {
  const aboutText =
    about ||
    "Born from a passion for transforming spaces with art, Frameology brings beautiful framing to everyone in Bangladesh. We believe the right frame doesn't just hold a print — it completes it. From a single cherished photograph to an entire gallery wall, we help you create spaces that tell your story.";
  return (
    <section id="about" className="py-24 lg:py-36 bg-muted/40">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="/assets/generated/about-brand.dim_1200x900.jpg"
            alt="Frameology brand story"
            className="w-full object-cover"
          />
          <div className="absolute -bottom-4 -right-4 w-full h-full border border-border -z-10" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Our Story
          </p>
          <h2 className="font-display text-4xl lg:text-5xl text-foreground leading-tight mb-8">
            Art that lives <em>with you.</em>
          </h2>
          <p className="font-body text-base leading-relaxed text-muted-foreground mb-6">
            {aboutText}
          </p>
          <p className="font-body text-sm text-muted-foreground">
            Follow our journey on Instagram{" "}
            <a
              href="https://www.instagram.com/frameology10"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-foreground hover:text-foreground/70 transition-colors"
            >
              @frameology10
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ── Marquee ───────────────────────────────────────────────
function MarqueeStrip() {
  const baseItems = [
    { id: "frames", label: "Premium Frames" },
    { id: "prints", label: "Fine Art Prints" },
    { id: "sets", label: "Gallery Sets" },
    { id: "gifts", label: "Thoughtful Gifts" },
    { id: "bd", label: "Delivering Across Bangladesh" },
    { id: "custom", label: "Custom Orders Welcome" },
  ];
  const marqueeItems = [
    ...baseItems.map((x) => ({ ...x, id: `a-${x.id}` })),
    ...baseItems.map((x) => ({ ...x, id: `b-${x.id}` })),
    ...baseItems.map((x) => ({ ...x, id: `c-${x.id}` })),
    ...baseItems.map((x) => ({ ...x, id: `d-${x.id}` })),
  ];
  return (
    <div className="overflow-hidden bg-foreground text-background py-3">
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["-50%", "0%"] }}
        transition={{
          duration: 24,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      >
        {marqueeItems.map((item) => (
          <span
            key={item.id}
            className="font-body text-xs tracking-[0.2em] uppercase text-background/70"
          >
            {item.label} <span className="ml-12 text-background/40">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ── Footer ────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;
  return (
    <footer className="bg-foreground text-background py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="font-display text-2xl tracking-[0.1em] mb-3">
              FRAMEOLOGY
            </h3>
            <p className="font-body text-sm text-background/60 leading-relaxed">
              Premium frames and fine art prints for the spaces you love.
              Delivering across Bangladesh.
            </p>
          </div>
          <div>
            <p className="font-body text-xs tracking-widest uppercase text-background/40 mb-4">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="#collections"
                className="font-body text-sm text-background/70 hover:text-background transition-colors"
              >
                Collections
              </a>
              <a
                href="#about"
                className="font-body text-sm text-background/70 hover:text-background transition-colors"
              >
                About
              </a>
            </div>
          </div>
          <div>
            <p className="font-body text-xs tracking-widest uppercase text-background/40 mb-4">
              Follow Along
            </p>
            <a
              href="https://www.instagram.com/frameology10"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-sm text-background/70 hover:text-background transition-colors"
            >
              <Instagram className="w-4 h-4" />
              @frameology10
            </a>
          </div>
        </div>
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <p className="font-body text-xs text-background/40">
            © {year} Frameology. All rights reserved.
          </p>
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-background/30 hover:text-background/50 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ── Main App ──────────────────────────────────────────────
function AppContent() {
  const { data: brandInfo } = useBrandInfo();
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero tagline={brandInfo?.tagline} />
        <MarqueeStrip />
        <Collections />
        <About about={brandInfo?.about} />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
