/* متجر ألعاب جيمرز (عصري ونيون) */

import React, { useState, useEffect, createContext, useContext } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

const GAMES = [
  { id: 1, name_ar: 'نيون ريسر', name_en: 'Neon Racer', price: 29.99, img: 'https://images.unsplash.com/photo-1605902711622-cfb43c44367e?auto=format&fit=crop&w=800&q=60' },
  { id: 2, name_ar: 'حصار المجرة', name_en: 'Galaxy Siege', price: 49.99, img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=60' },
  { id: 3, name_ar: 'شادو أوبس', name_en: 'Shadow Ops', price: 39.99, img: 'https://images.unsplash.com/photo-1605902711623-7f1331b2d0e2?auto=format&fit=crop&w=800&q=60' },
  { id: 4, name_ar: 'جراند ثيفت أوتو V', name_en: 'GTA V', price: 59.99, img: 'https://images.unsplash.com/photo-1624537908855-5ec7b1a02ef2?auto=format&fit=crop&w=800&q=60', link: 'https://store.rockstargames.com/game/buy-gta-v' }
];

const LangContext = createContext();
const AuthContext = createContext();
const CartContext = createContext();

export default function App() {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'ar');
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('lang', lang);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [lang, user, cart]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <AuthContext.Provider value={{ user, setUser }}>
        <CartContext.Provider value={{ cart, setCart }}>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/store" element={<Store />} />
                <Route path="/offers" element={<Offers />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
              </Routes>
            </Layout>
          </Router>
        </CartContext.Provider>
      </AuthContext.Provider>
    </LangContext.Provider>
  );
}

function Layout({ children }) {
  const { lang, setLang } = useContext(LangContext);
  const { user, setUser } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-white">
      <nav className="flex justify-between items-center p-4 bg-gray-950 shadow-md">
        <h1 className="text-2xl font-bold text-purple-400">Gamer Store</h1>
        <div className="flex gap-4 items-center">
          <Link to="/">🏠 {lang === 'ar' ? 'الرئيسية' : 'Home'}</Link>
          <Link to="/store">🎮 {lang === 'ar' ? 'المتجر' : 'Store'}</Link>
          <Link to="/offers">🔥 {lang === 'ar' ? 'العروض' : 'Offers'}</Link>
          <Link to="/cart">🛒 ({cart.length})</Link>
          <button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="px-2 py-1 bg-purple-700 rounded">{lang === 'ar' ? 'EN' : 'AR'}</button>
          {user ? (
            <button onClick={() => setUser(null)} className="px-3 py-1 bg-red-600 rounded">{lang === 'ar' ? 'تسجيل الخروج' : 'Logout'}</button>
          ) : (
            <button onClick={() => navigate('/login')} className="px-3 py-1 bg-purple-600 rounded">{lang === 'ar' ? 'تسجيل الدخول' : 'Login'}</button>
          )}
        </div>
      </nav>
      <div className="p-6">{children}</div>
    </div>
  );
}

function Home() {
  const { lang } = useContext(LangContext);
  return (
    <div className="text-center">
      <h2 className="text-4xl font-bold text-purple-400 mb-4">{lang === 'ar' ? 'مرحبًا بكم في متجر الجيمرز' : 'Welcome to Gamer Store'}</h2>
      <p className="text-gray-400">{lang === 'ar' ? 'اكتشف أحدث الألعاب بأسلوب عصري نيون' : 'Discover the latest games in neon gamer style'}</p>
    </div>
  );
}

function Store() {
  const { lang } = useContext(LangContext);
  const { cart, setCart } = useContext(CartContext);

  const addToCart = (game) => setCart([...cart, game]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {GAMES.map((g) => (
        <div key={g.id} className="bg-gray-800 p-4 rounded-2xl shadow-lg hover:scale-105 transition-transform">
          <img src={g.img} alt={g.name_en} className="rounded-xl mb-3" />
          <h3 className="text-xl text-purple-300">{lang === 'ar' ? g.name_ar : g.name_en}</h3>
          <p className="text-gray-400">${g.price}</p>
          {g.link ? (
            <a href={g.link} target="_blank" rel="noopener noreferrer" className="mt-3 block text-center bg-blue-700 py-2 rounded-xl">{lang === 'ar' ? 'رابط اللعبة' : 'Game Link'}</a>
          ) : null}
          <button onClick={() => addToCart(g)} className="mt-3 w-full bg-purple-700 py-2 rounded-xl">{lang === 'ar' ? 'أضف للسلة' : 'Add to cart'}</button>
        </div>
      ))}
    </div>
  );
}

function Offers() {
  const { lang } = useContext(LangContext);
  return <h2 className="text-2xl text-purple-400">{lang === 'ar' ? 'قسم العروض قادم قريبًا 🔥' : 'Offers coming soon 🔥'}</h2>;
}

function About() {
  const { lang } = useContext(LangContext);
  return <p>{lang === 'ar' ? 'نحن متجر متخصص لعشاق الألعاب.' : 'We are a store made for gamers.'}</p>;
}

function Contact() {
  const { lang } = useContext(LangContext);
  return <p>{lang === 'ar' ? 'تواصل معنا عبر البريد الإلكتروني: support@gamerstore.com' : 'Contact us: support@gamerstore.com'}</p>;
}

function Cart() {
  const { lang } = useContext(LangContext);
  const { cart, setCart } = useContext(CartContext);
  const total = cart.reduce((sum, g) => sum + g.price, 0).toFixed(2);
  const remove = (id) => setCart(cart.filter((g) => g.id !== id));

  return (
    <div>
      <h2 className="text-2xl text-purple-400 mb-4">{lang === 'ar' ? 'سلة المشتريات' : 'Shopping Cart'}</h2>
      {cart.length === 0 ? (
        <p>{lang === 'ar' ? 'السلة فارغة' : 'Your cart is empty'}</p>
      ) : (
        <>
          <ul className="space-y-3">
            {cart.map((g) => (
              <li key={g.id} className="flex justify-between bg-gray-800 p-3 rounded-xl">
                <span>{lang === 'ar' ? g.name_ar : g.name_en}</span>
                <button onClick={() => remove(g.id)} className="text-red-400">✖</button>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-lg">{lang === 'ar' ? 'الإجمالي:' : 'Total:'} ${total}</p>
          <button className="mt-3 bg-purple-700 py-2 px-4 rounded-xl">{lang === 'ar' ? 'إتمام الشراء' : 'Checkout'}</button>
        </>
      )}
    </div>
  );
}

function Login() {
  const { lang } = useContext(LangContext);
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState('');

  const submit = () => {
    if (name.trim() === '') return;
    setUser({ name });
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto bg-gray-800 p-6 rounded-2xl text-center">
      <h2 className="text-2xl text-purple-400 mb-4">{lang === 'ar' ? 'تسجيل الدخول' : 'Login'}</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder={lang === 'ar' ? 'اسم المستخدم' : 'Username'} className="w-full p-2 mb-4 rounded bg-gray-900 text-white" />
      <button onClick={submit} className="w-full py-2 bg-purple-700 rounded">{lang === 'ar' ? 'دخول' : 'Login'}</button>
    </div>
  );
}
