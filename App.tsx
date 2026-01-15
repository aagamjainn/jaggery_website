
import React, { useState, useEffect, useMemo } from 'react';
import { ShoppingCart, Menu, X, Leaf, Star, ChevronRight, Plus, Minus, Trash2, Wand2, ArrowLeft, CheckCircle2, ShieldCheck, Zap, Heart, Info, Clock, Sparkles, MapPin } from 'lucide-react';
import { PRODUCTS, HERITAGE_STORY } from './constants';
import { Product, CartItem, ViewState, Recipe, StoryStep } from './types';
import { generateRecipe, generateHeritageImage } from './services/geminiService';

export default function App() {
  const [view, setView] = useState<ViewState>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [orderComplete, setOrderComplete] = useState(false);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#F3E5AB]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-xl border-b border-[#E0D5C3]">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('home')}>
            <div className="bg-[#8B5E3C] p-2 rounded-xl text-white group-hover:rotate-12 transition">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#3E2723] serif">PureGold</span>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <NavItem active={view === 'home'} onClick={() => setView('home')} label="Home" />
            <NavItem active={view === 'heritage'} onClick={() => setView('heritage')} label="Heritage Story" />
            <NavItem active={view === 'shop'} onClick={() => setView('shop')} label="Shop Pure" />
            <NavItem active={view === 'recipe-ai'} onClick={() => setView('recipe-ai')} label="AI Kitchen" />
          </div>

          <div className="flex items-center gap-5">
            <button onClick={() => setView('cart')} className="relative p-3 bg-white shadow-sm border border-[#E0D5C3] rounded-2xl hover:bg-[#F3E5AB]/20 transition group">
              <ShoppingCart className="w-5 h-5 text-[#3E2723]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#8B5E3C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {orderComplete ? (
          <SuccessMessage onHome={() => setView('home')} />
        ) : view === 'home' ? (
          <HomePage onShop={() => setView('shop')} onAdd={addToCart} onRecipe={() => setView('recipe-ai')} onHeritage={() => setView('heritage')} />
        ) : view === 'heritage' ? (
          <HeritageView />
        ) : view === 'shop' ? (
          <ShopView products={PRODUCTS} activeCategory={activeCategory} setActiveCategory={setActiveCategory} onAdd={addToCart} />
        ) : view === 'cart' ? (
          <CartView cart={cart} total={cartTotal} onUpdateQty={updateQuantity} onCheckout={() => setView('checkout')} onContinueShopping={() => setView('shop')} />
        ) : view === 'checkout' ? (
          <CheckoutView cart={cart} total={cartTotal} onComplete={() => {setOrderComplete(true); setCart([]); setTimeout(() => {setOrderComplete(false); setView('home')}, 3000)}} onBack={() => setView('cart')} />
        ) : (
          <RecipeAiView />
        )}
      </main>

      <Footer setView={setView} />
    </div>
  );
}

// Sub-Pages

interface HomePageProps {
  onShop: () => void;
  onAdd: (product: Product) => void;
  onRecipe: () => void;
  onHeritage: () => void;
}

function HomePage({ onShop, onAdd, onRecipe, onHeritage }: HomePageProps) {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 bg-[#F3E5AB] px-5 py-2 rounded-full text-[#8B5E3C] text-sm font-bold shadow-sm">
              <MapPin className="w-4 h-4" /> The Hub of Jaggery: Kareli, MP
            </div>
            <h1 className="text-6xl md:text-8xl font-bold leading-[1.1] text-[#3E2723] serif">
              Pure Gold for <br/> <span className="text-[#8B5E3C] underline decoration-[#F3E5AB]">Your Health</span>
            </h1>
            <p className="text-xl text-[#5D4037] max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Experience India’s finest organic jaggery. Hand-crafted using ancient techniques, zero chemicals, and 100% minerals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
              <button onClick={onShop} className="bg-[#3E2723] text-white px-10 py-5 rounded-[2rem] text-lg font-bold shadow-2xl hover:bg-[#5D4037] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3">
                Order Pure Jaggery <ChevronRight className="w-5 h-5" />
              </button>
              <button onClick={onHeritage} className="bg-white text-[#3E2723] border border-[#E0D5C3] px-10 py-5 rounded-[2rem] text-lg font-bold hover:bg-[#F3E5AB]/20 transition flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5 text-amber-500" /> Discover Heritage
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] h-[130%] bg-[#F3E5AB]/40 rounded-full blur-[100px] animate-pulse"></div>
            <img src="https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1200&auto=format&fit=crop" className="relative z-10 rounded-[4rem] shadow-2xl rotate-2 hover:rotate-0 transition-all duration-700 w-full object-cover aspect-[4/5] border-[12px] border-white" alt="Pure Jaggery Powder" />
          </div>
        </div>
      </section>

      {/* Quick Commerce */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-white/60 backdrop-blur-md rounded-[3rem] p-12 border border-[#E0D5C3] flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold mb-2">Need it Now?</h2>
            <p className="text-gray-500 italic">Get PureGold delivered in 10 minutes via our partners.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-12 items-center">
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-black text-yellow-500 font-sans tracking-tighter">blinkit</div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Available</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-black text-purple-700 font-sans tracking-tighter">zepto</div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-black text-orange-600 font-sans tracking-tighter">Instamart</div>
              <span className="text-[10px] uppercase tracking-widest text-gray-400">10-Min Rush</span>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: The Golden Choice */}
      <section className="py-24 bg-[#3E2723] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h2 className="text-5xl font-bold text-center text-white mb-20 serif">The Golden Truth vs <br/><span className="text-[#F3E5AB]">The White Lie</span></h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <ComparisonCard 
              type="sugar" 
              title="Refined Sugar" 
              points={['Processed with Sulphur & Lime', 'Empty Calories (0 Minerals)', 'Direct cause of Insulin Spikes', 'Bleached with Chemicals']} 
            />
            <ComparisonCard 
              type="jaggery" 
              title="Kareli PureGold" 
              points={['100% Chemical-Free Clarification', 'Loaded with Iron & Magnesium', 'Slow Release Energy (Low GI)', 'Natural Detoxifier (Lungs & Liver)']} 
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center serif">Farm to Table Best-Sellers</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {PRODUCTS.map(p => <ProductCard key={p.id} product={p} onAdd={() => onAdd(p)} />)}
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 py-20 bg-[#F3E5AB]/10 rounded-[4rem]">
        <h2 className="text-4xl font-bold text-center mb-16 serif">Pure Love from India</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <TestimonialCard 
            img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop"
            name="Amit Khanna"
            role="Yoga Instructor"
            text="Replacing sugar with PureGold in my morning Kadha was a life-changer. You can taste the purity of Kareli soil in every spoon."
          />
          <TestimonialCard 
            img="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop"
            name="Sneha Patil"
            role="Certified Nutritionist"
            text="I recommend PureGold to all my clients. It's the only brand I trust because it's genuinely sulphate-free and traditional."
          />
          <TestimonialCard 
            img="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop"
            name="Vikram Singh"
            role="Gourmet Baker"
            text="The Shahi Cardamom variant is simply divine. It adds a depth of flavor to my tea cakes that sugar can never match."
          />
        </div>
      </section>
    </div>
  );
}

function HeritageView() {
  const [steps, setSteps] = useState<StoryStep[]>(HERITAGE_STORY);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadImages = async () => {
      setLoading(true);
      const updatedSteps = [...steps];
      for (let i = 0; i < updatedSteps.length; i++) {
        if (!updatedSteps[i].imageUrl) {
          const url = await generateHeritageImage(updatedSteps[i].imagePrompt);
          if (url) updatedSteps[i].imageUrl = url;
        }
      }
      setSteps(updatedSteps);
      setLoading(false);
    };
    loadImages();
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-20 space-y-24">
      <div className="text-center max-w-2xl mx-auto space-y-6">
        <h2 className="text-5xl font-bold serif">The Kareli Heritage</h2>
        <p className="text-gray-500 italic text-lg leading-relaxed">
          Step into the heart of Madhya Pradesh, where jaggery making is an art form passed down through generations.
        </p>
      </div>

      <div className="space-y-32">
        {steps.map((step, idx) => (
          <div key={step.id} className={`flex flex-col lg:flex-row items-center gap-16 ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
            <div className="flex-1 space-y-6">
              <span className="text-7xl font-bold text-[#F3E5AB] serif opacity-50">0{step.id}</span>
              <h3 className="text-3xl font-bold serif">{step.title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed">{step.text}</p>
            </div>
            <div className="flex-1 w-full h-[400px] bg-white rounded-[3rem] shadow-xl overflow-hidden border-8 border-white group">
              {step.imageUrl ? (
                <img src={step.imageUrl} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt={step.title} />
              ) : (
                <div className="w-full h-full bg-[#FDFBF7] flex items-center justify-center animate-pulse">
                   <Leaf className="w-12 h-12 text-[#8B5E3C] animate-spin" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#8B5E3C] p-16 rounded-[4rem] text-center text-white space-y-8">
        <ShieldCheck className="w-20 h-20 mx-auto text-[#F3E5AB]" />
        <h3 className="text-4xl font-bold serif">Our Promise: Absolute Purity</h3>
        <p className="max-w-2xl mx-auto text-[#E0D5C3] text-lg">
          In Kareli, we don't just make jaggery; we harvest health. No lime, no sulphur, no additives—just the pure soul of sugarcane.
        </p>
      </div>
    </div>
  );
}

// Components

function NavItem({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button 
      onClick={onClick} 
      className={`relative text-sm font-bold tracking-wide transition group ${active ? 'text-[#8B5E3C]' : 'text-[#3E2723] hover:text-[#8B5E3C]'}`}
    >
      {label}
      <span className={`absolute -bottom-1 left-0 h-[2px] bg-[#8B5E3C] transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
    </button>
  );
}

interface ProductCardProps {
  product: Product;
  onAdd: () => void;
}

// Fixed: Using React.FC to properly handle internal React props like 'key' and prevent assignment errors.
const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <div className="group bg-white rounded-[2.5rem] overflow-hidden border border-[#E0D5C3] hover:shadow-2xl hover:border-[#F3E5AB] transition-all duration-500">
      <div className="relative aspect-square overflow-hidden bg-[#FDFBF7] p-4">
        <img src={product.image} className="w-full h-full object-cover rounded-[2rem] group-hover:scale-105 transition duration-500 shadow-sm" alt={product.name} />
        <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl text-lg font-bold shadow-md text-[#8B5E3C]">
          ₹{product.price}
        </div>
      </div>
      <div className="p-8 space-y-4">
        <h3 className="text-xl font-bold serif group-hover:text-[#8B5E3C] transition">{product.name}</h3>
        <p className="text-xs text-gray-500 line-clamp-2 italic">{product.description}</p>
        <button onClick={onAdd} className="w-full py-4 bg-[#F3E5AB]/20 text-[#8B5E3C] rounded-2xl font-bold hover:bg-[#8B5E3C] hover:text-white transition-all flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> Add to Order
        </button>
      </div>
    </div>
  );
};

function ComparisonCard({ type, title, points }: { type: 'sugar' | 'jaggery'; title: string; points: string[] }) {
  const isJaggery = type === 'jaggery';
  return (
    <div className={`p-10 rounded-[3rem] border ${isJaggery ? 'bg-[#8B5E3C] border-[#F3E5AB] shadow-2xl scale-105' : 'bg-white/5 border-white/10'}`}>
      <div className="flex items-center gap-4 mb-8">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isJaggery ? 'bg-[#F3E5AB] text-[#8B5E3C]' : 'bg-red-400/20 text-red-400'}`}>
          {isJaggery ? <ShieldCheck className="w-6 h-6" /> : <X className="w-6 h-6" />}
        </div>
        <h3 className="text-2xl font-bold text-white serif">{title}</h3>
      </div>
      <ul className="space-y-5">
        {points.map((p, i) => (
          <li key={i} className="flex gap-4 text-[#E0D5C3] font-light">
            <span className={`w-1.5 h-1.5 mt-2 rounded-full flex-shrink-0 ${isJaggery ? 'bg-[#F3E5AB]' : 'bg-red-400/50'}`}></span>
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function TestimonialCard({ img, name, role, text }: { img: string; name: string; role: string; text: string }) {
  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-[#E0D5C3] relative group hover:shadow-xl transition-all">
      <div className="flex items-center gap-5 mb-8">
        <div className="w-16 h-16 rounded-full border-4 border-[#F3E5AB] overflow-hidden group-hover:scale-110 transition">
          <img src={img} className="w-full h-full object-cover" alt={name} />
        </div>
        <div>
          <h4 className="font-bold text-[#3E2723]">{name}</h4>
          <p className="text-xs text-gray-400 uppercase tracking-widest">{role}</p>
        </div>
      </div>
      <p className="text-gray-600 italic leading-relaxed">"{text}"</p>
    </div>
  );
}

function Footer({ setView }: { setView: (view: ViewState) => void }) {
  return (
    <footer className="bg-[#3E2723] text-white py-20">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <Leaf className="w-6 h-6 text-[#F3E5AB]" />
            <span className="text-3xl font-bold serif">PureGold</span>
          </div>
          <p className="text-[#E0D5C3] font-light italic leading-relaxed">From the iron Kadhais of Kareli to your doorstep. The purest organic jaggery in India.</p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-[#8B5E3C] mb-8">Navigation</h4>
          <ul className="space-y-4 text-[#E0D5C3] font-light">
            <li><button onClick={() => setView('home')} className="hover:text-white">Home</button></li>
            <li><button onClick={() => setView('shop')} className="hover:text-white">Shop Now</button></li>
            <li><button onClick={() => setView('heritage')} className="hover:text-white">Heritage Story</button></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-[#8B5E3C] mb-8">Location</h4>
          <p className="text-[#E0D5C3] font-light">Kareli Jaggery Hub,<br/>Narsinghpur District,<br/>Madhya Pradesh, India</p>
        </div>
        <div>
          <h4 className="text-sm uppercase tracking-[0.2em] font-bold text-[#8B5E3C] mb-8">Contact</h4>
          <p className="text-[#E0D5C3] font-light">pure@goldkareli.com<br/>+91 98765 43210</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-white/5 text-center text-xs text-white/30 tracking-widest">
        © 2024 PUREGOLD KARELI. ALL RIGHTS RESERVED. TRADITIONALLY CRAFTED.
      </div>
    </footer>
  );
}

interface ShopViewProps {
  products: Product[];
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  onAdd: (product: Product) => void;
}

function ShopView({ products, activeCategory, setActiveCategory, onAdd }: ShopViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20">
       <div className="flex justify-between items-end mb-16">
         <h2 className="text-5xl font-bold serif">The Shop</h2>
         <div className="flex gap-4 p-2 bg-white rounded-2xl border border-[#E0D5C3]">
           {['all', 'powder', 'spiced', 'block'].map(cat => (
             <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-6 py-2 rounded-xl text-sm font-bold capitalize transition ${activeCategory === cat ? 'bg-[#8B5E3C] text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}>{cat}</button>
           ))}
         </div>
       </div>
       <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
         {products.filter((p) => activeCategory === 'all' || p.category === activeCategory).map((p) => <ProductCard key={p.id} product={p} onAdd={() => onAdd(p)} />)}
       </div>
    </div>
  );
}

function RecipeAiView() {
  const [ingredient, setIngredient] = useState('Pure Jaggery Powder');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const data = await generateRecipe(ingredient);
      setRecipe(data);
    } catch (e) {
      console.error("Failed to generate recipe:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="text-center space-y-8 mb-16">
        <div className="inline-block bg-[#F3E5AB] p-4 rounded-3xl mb-4">
          <Wand2 className="w-10 h-10 text-[#8B5E3C]" />
        </div>
        <h2 className="text-5xl font-bold serif">AI Gold Kitchen</h2>
        <p className="text-gray-500 max-w-xl mx-auto italic">Let our AI suggest healthy recipes using traditional Kareli jaggery. Pure ingredients, pure health.</p>
        
        <div className="flex gap-4 max-w-md mx-auto">
          <input 
            value={ingredient}
            onChange={(e) => setIngredient(e.target.value)}
            className="flex-grow p-4 rounded-2xl border border-[#E0D5C3] focus:ring-2 focus:ring-[#8B5E3C] outline-none"
            placeholder="Main ingredient (e.g. Oats, Milk)"
          />
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="bg-[#3E2723] text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-[#5D4037] disabled:opacity-50"
          >
            {loading ? <Clock className="animate-spin w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
            Craft Recipe
          </button>
        </div>
      </div>

      {recipe && (
        <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-[#E0D5C3] space-y-8 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex justify-between items-start">
            <h3 className="text-4xl font-bold serif text-[#3E2723]">{recipe.title}</h3>
            <span className="bg-[#F3E5AB] text-[#8B5E3C] px-6 py-2 rounded-full font-bold text-sm flex items-center gap-2">
              <Clock className="w-4 h-4" /> {recipe.cookTime}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h4 className="text-xl font-bold flex items-center gap-3 text-[#8B5E3C]">
                <Plus className="w-5 h-5" /> Ingredients
              </h4>
              <ul className="space-y-4">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex gap-4 items-center text-gray-600">
                    <div className="w-2 h-2 rounded-full bg-[#F3E5AB]"></div>
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-xl font-bold flex items-center gap-3 text-[#8B5E3C]">
                <CheckCircle2 className="w-5 h-5" /> Instructions
              </h4>
              <ol className="space-y-6">
                {recipe.instructions.map((step, i) => (
                  <li key={i} className="flex gap-5">
                    <span className="font-bold text-[#F3E5AB] text-lg">{i + 1}.</span>
                    <p className="text-gray-600 leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SuccessMessage({ onHome }: { onHome: () => void }) { 
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center space-y-10">
      <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
        <CheckCircle2 className="w-16 h-16 text-green-600" />
      </div>
      <h2 className="text-5xl font-bold serif">Order Placed Successfully!</h2>
      <p className="text-xl text-gray-500 italic">Your PureGold is on its way from the fields of Kareli. We’ve sent a confirmation to your email.</p>
      <button onClick={onHome} className="bg-[#3E2723] text-white px-12 py-5 rounded-[2rem] font-bold shadow-xl flex items-center gap-3 mx-auto">
        <ArrowLeft className="w-5 h-5" /> Back to Home
      </button>
    </div>
  ); 
}

interface CartViewProps {
  cart: CartItem[];
  total: number;
  onUpdateQty: (id: string, delta: number) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

function CartView({ cart, total, onUpdateQty, onCheckout, onContinueShopping }: CartViewProps) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <h2 className="text-4xl font-bold serif mb-10">Your Basket</h2>
      {cart.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-[3rem] border border-[#E0D5C3] p-16">
          <div className="bg-[#FDFBF7] w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
             <ShoppingCart className="w-10 h-10 text-[#E0D5C3]" />
          </div>
          <p className="mb-10 italic text-gray-400 text-lg">Your basket is feeling a bit empty...</p>
          <button onClick={onContinueShopping} className="bg-[#8B5E3C] text-white px-12 py-5 rounded-full font-bold shadow-lg hover:bg-[#5D4037] transition">Explore Shop</button>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-8 p-8 bg-white rounded-[2.5rem] border border-[#E0D5C3] group hover:shadow-xl transition duration-500">
                <img src={item.image} className="w-24 h-24 rounded-2xl object-cover shadow-sm" alt={item.name} />
                <div className="flex-grow">
                  <h4 className="text-xl font-bold serif">{item.name}</h4>
                  <p className="text-sm text-[#8B5E3C] font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-6 bg-[#FDFBF7] p-3 rounded-2xl border border-[#E0D5C3]">
                  <button onClick={() => onUpdateQty(item.id, -1)} className="p-2 hover:bg-[#F3E5AB] rounded-xl transition text-[#8B5E3C]"><Minus className="w-4 h-4" /></button>
                  <span className="font-bold text-lg min-w-[20px] text-center">{item.quantity}</span>
                  <button onClick={() => onUpdateQty(item.id, 1)} className="p-2 hover:bg-[#F3E5AB] rounded-xl transition text-[#8B5E3C]"><Plus className="w-4 h-4" /></button>
                </div>
                <button onClick={() => onUpdateQty(item.id, -item.quantity)} className="p-4 text-gray-300 hover:text-red-400 transition">
                  <Trash2 className="w-6 h-6" />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-white p-12 rounded-[3rem] border border-[#E0D5C3] flex flex-col md:flex-row justify-between items-center gap-10">
            <div>
               <p className="text-gray-400 uppercase tracking-widest text-xs font-bold mb-2">Total Investment in Health</p>
               <span className="text-5xl font-bold serif text-[#3E2723]">₹{total}</span>
            </div>
            <button onClick={onCheckout} className="bg-[#3E2723] text-white px-16 py-6 rounded-[2rem] font-bold shadow-2xl hover:bg-[#5D4037] transition-all transform hover:-translate-y-1">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

interface CheckoutViewProps {
  cart: CartItem[];
  total: number;
  onComplete: () => void;
  onBack: () => void;
}

function CheckoutView({ cart, total, onComplete, onBack }: CheckoutViewProps) {
  return (
    <div className="max-w-lg mx-auto px-4 py-20">
       <button onClick={onBack} className="flex items-center gap-2 mb-10 text-gray-400 hover:text-[#3E2723] font-bold transition">
         <ArrowLeft className="w-4 h-4" /> Go Back to Basket
       </button>
       <div className="bg-white p-12 rounded-[3rem] shadow-2xl border border-[#E0D5C3] space-y-10">
         <div className="text-center space-y-4">
           <h2 className="text-3xl font-bold serif">Order Summary</h2>
           <div className="text-5xl font-bold text-[#8B5E3C]">₹{total}</div>
         </div>
         <div className="space-y-4 py-8 border-y border-[#FDFBF7]">
           {cart.map((item) => (
             <div className="flex justify-between items-center" key={item.id}>
               <div className="flex flex-col">
                 <span className="font-bold text-[#3E2723]">{item.name}</span>
                 <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
               </div>
               <span className="font-bold">₹{item.price * item.quantity}</span>
             </div>
           ))}
         </div>
         <div className="space-y-4">
           <div className="flex justify-between text-gray-400 text-sm">
             <span>Shipping</span>
             <span className="text-green-600 font-bold">FREE</span>
           </div>
           <div className="flex justify-between font-bold text-xl pt-4">
             <span>Payable Now</span>
             <span>₹{total}</span>
           </div>
         </div>
         <button onClick={onComplete} className="w-full py-6 bg-[#3E2723] text-white rounded-[2rem] font-bold shadow-2xl hover:bg-[#5D4037] transition-all">Complete Payment</button>
         <div className="flex items-center justify-center gap-3 text-xs text-gray-400 italic">
           <ShieldCheck className="w-4 h-4" /> Secure SSL Encrypted Checkout
         </div>
       </div>
    </div>
  );
}
