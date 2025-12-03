import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Gift, Sparkles, Heart, TrendingUp, Package, Mail, Instagram, Twitter, Linkedin, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const PRODUCTS = [
  {
    id: 1,
    name: "Personalized Photo Frame",
    description: "Custom memories, frame-worthy",
    price: 1299,
    image: "/product-frame.png",
    featured: true,
  },
  {
    id: 2,
    name: "Scented Candle Set",
    description: "Vibes in wax form",
    price: 899,
    image: "/product-candles.png",
    featured: true,
  },
  {
    id: 3,
    name: "Leather Journal",
    description: "For deep thoughts & doodles",
    price: 1450,
    image: "/product-journal.png",
    featured: false,
  },
  {
    id: 4,
    name: "Aesthetic Desk Decor",
    description: "Desk setup goals",
    price: 799,
    image: "/product-decor.png",
    featured: true,
  },
];

const QUICK_SUGGESTIONS = [
  "Mom who collects showpieces",
  "Boyfriend — 1yr anniversary, classy",
  "College hostel decor (aesthetic & cheap)",
  "Friend who loves plants",
  "Dad who has everything",
  "Sister's first apartment",
];

const QUICK_CHIPS = ["Anniversary", "Classy", "Under ₹3k", "+ Add tag"];

export default function Home() {
  const [cartCount] = useState(3);
  const [cartTotal] = useState(4500);
  const [showAI, setShowAI] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [selectedChips, setSelectedChips] = useState<string[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!showAI) {
        setShowAI(true);
      }
    }, 8000);
    return () => clearTimeout(timer);
  }, [showAI]);

  const toggleChip = (chip: string) => {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-md shadow-sm" : "bg-background"
        }`}
        style={{ height: "72px" }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-3xl">🔥</div>
            <span className="text-2xl font-bold text-foreground">Toastd</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a href="#shop" className="text-foreground hover:text-primary transition-colors font-medium">
              Shop
            </a>
            <a href="#trending" className="text-foreground hover:text-primary transition-colors font-medium">
              Trending
            </a>
            <a href="#bundles" className="text-foreground hover:text-primary transition-colors font-medium">
              Bundles
            </a>
            <a href="#for-her" className="text-foreground hover:text-primary transition-colors font-medium">
              For Her
            </a>
            <a href="#for-him" className="text-foreground hover:text-primary transition-colors font-medium">
              For Him
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <Search className="w-5 h-5 text-foreground" />
            </button>
            <button className="relative p-2 hover:bg-muted rounded-full transition-colors">
              <ShoppingCart className="w-5 h-5 text-foreground" />
              <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-primary text-primary-foreground text-xs">
                {cartCount}
              </Badge>
            </button>
            <button className="p-2 hover:bg-muted rounded-full transition-colors">
              <User className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>
      </header>

      <main className="pt-24">
        <section className="min-h-[calc(100vh-6rem)] flex items-center justify-center px-6 py-12">
          <div className="max-w-4xl w-full">
            <div className="text-center mb-8">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
                Find the perfect gift, without the overthinking.
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Tell us who, the vibe, and your budget. We'll curate the <span className="italic">chef's kiss</span>{" "}
                options.
              </p>
            </div>

            <div className="bg-card rounded-2xl shadow-xl p-6 md:p-8 mb-8">
              <div className="relative mb-4">
                <Input
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                  placeholder="🎁 Gift for mom who collects showpieces"
                  className="h-12 text-lg pl-4 pr-4 border-2 focus-visible:ring-primary"
                />
                {searchFocused && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-xl shadow-lg p-2 z-10">
                    {QUICK_SUGGESTIONS.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSearchValue(suggestion);
                          setSearchFocused(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-muted rounded-lg transition-colors text-sm"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                <select className="h-11 px-3 rounded-lg border bg-background text-sm">
                  <option>Relationship</option>
                  <option>Mom</option>
                  <option>Dad</option>
                  <option>Partner</option>
                  <option>Friend</option>
                  <option>Colleague</option>
                </select>
                <select className="h-11 px-3 rounded-lg border bg-background text-sm">
                  <option>Budget</option>
                  <option>Under ₹1k</option>
                  <option>₹1k - ₹3k</option>
                  <option>₹3k - ₹5k</option>
                  <option>₹5k+</option>
                </select>
                <select className="h-11 px-3 rounded-lg border bg-background text-sm">
                  <option>Vibe</option>
                  <option>Classy</option>
                  <option>Quirky</option>
                  <option>Aesthetic</option>
                  <option>Practical</option>
                  <option>Luxury</option>
                </select>
                <select className="h-11 px-3 rounded-lg border bg-background text-sm">
                  <option>Age</option>
                  <option>18-25</option>
                  <option>26-35</option>
                  <option>36-50</option>
                  <option>50+</option>
                </select>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {QUICK_CHIPS.map((chip, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleChip(chip)}
                    className={`h-8 px-4 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedChips.includes(chip)
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground hover:bg-muted/80"
                    }`}
                  >
                    {chip}
                  </button>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 h-12 text-base font-semibold rounded-xl hover:-translate-y-0.5 transition-transform">
                  Find My Gift <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="h-12 text-base font-semibold rounded-xl hover:-translate-y-0.5 transition-transform"
                >
                  🎲 Surprise Me
                </Button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-12 text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Gift className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">Tell us</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">We curate</p>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <p className="text-sm font-medium">You impress</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6" id="shop">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-2">
                Trending picks you'll actually post about
              </h2>
              <p className="text-lg text-muted-foreground">Curated weekly. Zero basic picks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="group bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.featured && (
                      <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                        Toastd Pick 🔥
                      </Badge>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-foreground mb-1">{product.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-foreground">₹{product.price.toLocaleString()}</span>
                      <Button size="sm" className="rounded-lg">
                        Quick Add <ChevronRight className="ml-1 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              <div
                className="group bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer p-6 flex flex-col justify-between"
                id="bundles"
              >
                <div>
                  <div className="mb-4">
                    <Badge className="bg-primary text-primary-foreground mb-3">Bundle Deal</Badge>
                    <h3 className="text-2xl font-bold text-foreground mb-2">🎁 The Anniversary Flex Pack</h3>
                    <p className="text-sm text-muted-foreground mb-4">3 items • Save ₹450</p>
                  </div>

                  <div className="relative h-48 mb-4">
                    <img
                      src="/bundle-gift.png"
                      alt="Bundle"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                        <span className="text-secondary">✓</span>
                      </div>
                      <span className="text-foreground">Gift wrap included</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-5 h-5 rounded-full bg-secondary/20 flex items-center justify-center">
                        <span className="text-secondary">✓</span>
                      </div>
                      <span className="text-foreground">Card with custom message</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-2xl font-bold text-foreground">₹2,850</span>
                    <span className="text-lg text-muted-foreground line-through">₹3,300</span>
                  </div>
                  <Button className="w-full rounded-lg">
                    Add Bundle to Cart <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 px-6 bg-muted/30" id="trending">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-2">What's trending right now</h2>
              <p className="text-lg text-muted-foreground">Curated weekly. Zero basic picks.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <TrendingUp className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-bold text-foreground mb-2">Diwali Specials</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Gifts that'll make you the favorite relative
                </p>
                <Button variant="link" className="p-0 h-auto text-primary">
                  Explore <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <Package className="w-8 h-8 text-secondary mb-3" />
                <h3 className="text-xl font-bold text-foreground mb-2">Secret Santa Steals</h3>
                <p className="text-muted-foreground text-sm mb-4">Under ₹1k, but looks ₹5k</p>
                <Button variant="link" className="p-0 h-auto text-primary">
                  Explore <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow cursor-pointer">
                <Heart className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-xl font-bold text-foreground mb-2">Forgot the Date Energy</h3>
                <p className="text-muted-foreground text-sm mb-4">Same-day delivery, saved relationships</p>
                <Button variant="link" className="p-0 h-auto text-primary">
                  Explore <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground text-background py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">🔥</div>
                <span className="text-xl font-bold">Toastd</span>
              </div>
              <p className="text-sm opacity-80">
                Discovery commerce for the overthinking generation. Find the chef's kiss gifts, minus the stress.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-3">About</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Our Story
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Press
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-3">Shop</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Trending Now
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Gift Bundles
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    For Her
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    For Him
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-3">Support</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Shipping & Returns
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition-opacity">
                    Gift Cards
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-80">© 2024 Toastd. All rights reserved. Made with 🔥 in India.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <AIAssistant isOpen={showAI} onClose={() => setShowAI(false)} />

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card shadow-lg border-t z-40">
        <div className="h-16 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-foreground" />
            <span className="font-semibold text-foreground">
              {cartCount} items • ₹{cartTotal.toLocaleString()}
            </span>
          </div>
          <Button className="rounded-lg">
            Checkout <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function AIAssistant({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [messages, setMessages] = useState([
    {
      type: "bot",
      text: "Chalo, spill the vibes. What's the occasion?",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickActions = ["Birthday gift", "Anniversary", "Surprise me"];

  const handleSend = () => {
    if (!inputValue.trim()) return;
    setMessages([...messages, { type: "user", text: inputValue }]);
    setInputValue("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: "Got it! Let me find some chef's kiss options for you... 🔥",
        },
      ]);
    }, 1000);
  };

  if (!isOpen) {
    return (
      <button
        onClick={onClose}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary shadow-lg flex items-center justify-center hover:scale-110 transition-transform z-50 animate-pulse"
        style={{ animationDuration: "2s" }}
      >
        <Sparkles className="w-6 h-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-8 right-8 w-[360px] h-[500px] bg-card rounded-2xl shadow-2xl flex flex-col z-50 border">
      <div className="bg-gradient-to-r from-primary to-secondary p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-white">Toastd AI</h3>
            <p className="text-xs text-white/80">Online now</p>
          </div>
        </div>
        <button onClick={onClose} className="text-white hover:bg-white/20 rounded-full p-1 transition-colors">
          ✕
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[80%] px-4 py-2 rounded-2xl ${
                msg.type === "user"
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-muted text-foreground rounded-bl-sm"
              }`}
            >
              <p className="text-sm">{msg.text}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t">
        <div className="flex flex-wrap gap-2 mb-3">
          {quickActions.map((action, idx) => (
            <button
              key={idx}
              onClick={() => {
                setMessages([...messages, { type: "user", text: action }]);
                setTimeout(() => {
                  setMessages((prev) => [
                    ...prev,
                    {
                      type: "bot",
                      text: "Perfect! Let me curate something special... ✨",
                    },
                  ]);
                }, 1000);
              }}
              className="px-3 py-1.5 text-xs font-medium bg-muted hover:bg-muted/80 rounded-full transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            className="flex-1 h-10"
          />
          <Button onClick={handleSend} size="sm" className="h-10 px-4">
            Send
          </Button>
        </div>
      </div>
    </div>
  );
}
