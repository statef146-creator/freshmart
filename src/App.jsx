import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ShoppingCart, Menu, X, Leaf, Apple, Milk, Beef, Croissant, Home, ArrowRight, Star, User, MessageCircle, Camera, Video, Plus } from 'lucide-react'
import './App.css'

// Data
const categories = [
  { id: 1, name: 'Fruits', icon: Apple, color: '#90be6d' },
  { id: 2, name: 'Vegetables', icon: Leaf, color: '#43aa8b' },
  { id: 3, name: 'Dairy', icon: Milk, color: '#f4a261' },
  { id: 4, name: 'Meat', icon: Beef, color: '#e76f51' },
  { id: 5, name: 'Bakery', icon: Croissant, color: '#e9c46a' },
  { id: 6, name: 'Household', icon: Home, color: '#2a9d8f' },
]

const products = [
  { id: 1, name: 'Organic Apples', price: 749, unit: 'per kg', category: 'fruits', badge: 'Fresh', color: '#90be6d', emoji: '🍎' },
  { id: 2, name: 'Fresh Bananas', price: 200, unit: 'per bunch', category: 'fruits', badge: null, color: '#f4d35e', emoji: '🍌' },
  { id: 3, name: 'Baby Spinach', price: 350, unit: 'per bundle', category: 'vegetables', badge: 'Organic', color: '#43aa8b', emoji: '🥬' },
  { id: 4, name: 'Carrots Bundle', price: 150, unit: 'per bunch', category: 'vegetables', badge: null, color: '#e76f51', emoji: '🥕' },
  { id: 5, name: 'Whole Milk', price: 180, unit: 'per liter', category: 'dairy', badge: 'Local', color: '#f4a261', emoji: '🥛' },
  { id: 6, name: 'Greek Yogurt', price: 450, unit: 'per cup', category: 'dairy', badge: null, color: '#ffffff', emoji: '🍦' },
  { id: 7, name: 'Grass-fed Beef', price: 1200, unit: 'per kg', category: 'meat', badge: 'Premium', color: '#e76f51', emoji: '🥩' },
  { id: 8, name: 'Chicken Breast', price: 650, unit: 'per kg', category: 'meat', badge: null, color: '#f4d35e', emoji: '🍗' },
]

const testimonials = [
  { id: 1, text: "FreshMart has completely changed how I shop for groceries. The quality is unmatched and delivery is always on time!", author: "Sarah M.", initials: "SM", rating: 5 },
  { id: 2, text: "The fresh produce selection is incredible. My family loves that we can get farm-fresh ingredients without leaving home.", author: "James K.", initials: "JK", rating: 5 },
  { id: 3, text: "Best supermarket experience I've ever had online. The website is easy to use and the products arrive perfectly.", author: "Emily R.", initials: "ER", rating: 5 },
]

// Components
function Navbar({ cartCount, onMenuToggle, menuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="navbar-content">
        <motion.div className="logo" whileHover={{ scale: 1.05 }}>
          <div className="logo-icon">
            <Leaf size={20} />
          </div>
          FreshMart
        </motion.div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#categories">Categories</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#offers">Deals</a></li>
          <li><a href="#testimonials">About</a></li>
        </ul>

        <div className="nav-right">
          <motion.button className="cart-btn" whileTap={{ scale: 0.9 }}>
            <ShoppingCart className="cart-icon" />
            {cartCount > 0 && (
              <motion.span
                className="cart-count"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                key={cartCount}
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button className="menu-toggle" onClick={onMenuToggle}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

function MobileMenu({ open, onClose }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="mobile-menu-overlay open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={`mobile-menu ${open ? 'open' : ''}`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25 }}
          >
            <button className="mobile-close" onClick={onClose}>
              <X size={24} />
            </button>
            <ul className="mobile-nav-links">
              <li><a href="#home" onClick={onClose}>Home</a></li>
              <li><a href="#categories" onClick={onClose}>Categories</a></li>
              <li><a href="#products" onClick={onClose}>Products</a></li>
              <li><a href="#offers" onClick={onClose}>Deals</a></li>
              <li><a href="#testimonials" onClick={onClose}>About</a></li>
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 100])
  const y2 = useTransform(scrollY, [0, 500], [0, -50])

  return (
    <section className="hero" id="home">
      <div className="hero-bg-shapes">
        <motion.div className="hero-shape hero-shape-1" style={{ y: y1 }} animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="hero-shape hero-shape-2" style={{ y: y2 }} animate={{ rotate: -360 }} transition={{ duration: 25, repeat: Infinity, ease: 'linear' }} />
        <motion.div className="hero-shape hero-shape-3" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 4, repeat: Infinity }} />
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Fresh groceries,{' '}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              style={{ color: '#f4a261' }}
            >
              delivered
            </motion.span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Pre-order your favorite fresh produce, dairy, meats, and household essentials. Quality you can taste, convenience you'll love.
          </motion.p>
          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.button className="btn-primary" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Shop Now
            </motion.button>
            <motion.button className="btn-outline" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-images"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.div className="floating-img floating-img-1" style={{ y: y1 }} animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity }}>
            🥗
          </motion.div>
          <motion.div className="floating-img floating-img-2" style={{ y: y2 }} animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}>
            🍊
          </motion.div>
          <motion.div className="floating-img floating-img-3" animate={{ y: [0, -15, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}>
            🧀
          </motion.div>
          <motion.div className="floating-img floating-img-4" animate={{ y: [0, 10, 0] }} transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}>
            🥦
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Categories() {
  return (
    <section className="categories" id="categories">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Shop by Category</h2>
          <p>Browse our wide selection of fresh products</p>
        </motion.div>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              className="category-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="category-icon" style={{ background: category.color + '20' }}>
                <category.icon style={{ color: category.color }} />
              </div>
              <h3>{category.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Products({ addToCart }) {
  return (
    <section className="products" id="products">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Featured Products</h2>
          <p>Handpicked fresh items just for you</p>
        </motion.div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="product-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="product-image">
                <div className="product-image-bg" style={{ background: product.color + '30' }}>
                  {product.emoji}
                </div>
                {product.badge && <span className="product-badge">{product.badge}</span>}
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-price">KSh {product.price.toLocaleString()}</div>
                <div className="product-unit">{product.unit}</div>
                <motion.button
                  className="add-to-cart"
                  onClick={() => addToCart(product)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Plus size={18} />
                  Add to Cart
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    { number: 1, title: 'Browse & Select', desc: 'Explore our wide range of fresh products and add items to your cart.' },
    { number: 2, title: 'Schedule Delivery', desc: 'Choose a convenient delivery time that works for your schedule.' },
    { number: 3, title: 'Enjoy Freshness', desc: 'Receive your fresh groceries at your doorsteps, ready to enjoy!' },
  ]

  return (
    <section className="how-it-works">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>How It Works</h2>
          <p>Three simple steps to fresh groceries</p>
        </motion.div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className="step-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <motion.div
                className="step-number"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                {step.number}
              </motion.div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Offers() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 42, seconds: 18 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        if (seconds > 0) seconds--
        else {
          seconds = 59
          if (minutes > 0) minutes--
          else {
            minutes = 59
            if (hours > 0) hours--
          }
        }
        return { hours, minutes, seconds }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="offers" id="offers">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Special Offer</h2>
          <p>Get 25% off on your first order!</p>

          <div className="countdown">
            {Object.entries(timeLeft).map(([label, value]) => (
              <motion.div
                key={label}
                className="countdown-item"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <span className="countdown-number">{String(value).padStart(2, '0')}</span>
                <span className="countdown-label">{label}</span>
              </motion.div>
            ))}
          </div>

          <motion.button
            className="offers-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Order Now <ArrowRight style={{ marginLeft: 8 }} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>What Our Customers Say</h2>
          <p>Join thousands of happy shoppers</p>
        </motion.div>

        <div className="testimonial-slider">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonial-quote"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              "{testimonials[current].text}"
            </motion.div>
          </AnimatePresence>

          <div className="testimonial-author">
            <div className="author-avatar">{testimonials[current].initials}</div>
            <div className="author-info">
              <h4>{testimonials[current].author}</h4>
              <div className="stars">
                {[...Array(testimonials[current].rating)].map((_, i) => (
                  <Star key={i} fill="#e9c46a" />
                ))}
              </div>
            </div>
          </div>

          <div className="testimonial-dots">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>FreshMart</h3>
            <p>Your trusted destination for fresh groceries and quality household essentials. Delivering freshness to your door since 2020.</p>
            <div className="social-links">
              <a href="#"><User /></a>
              <a href="#"><MessageCircle /></a>
              <a href="#"><Camera /></a>
              <a href="#"><Video /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Shop</a></li>
              <li><a href="#offers">Deals</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul className="footer-links">
              <li><a href="#">Fruits & Vegetables</a></li>
              <li><a href="#">Dairy & Eggs</a></li>
              <li><a href="#">Meat & Seafood</a></li>
              <li><a href="#">Bakery</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Shipping Info</a></li>
              <li><a href="#">Returns</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 FreshMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

// Main App
function App() {
  const [cartCount, setCartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  const addToCart = (product) => {
    setCartCount(prev => prev + 1)
  }

  return (
    <>
      <Navbar cartCount={cartCount} onMenuToggle={() => setMenuOpen(!menuOpen)} menuOpen={menuOpen} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <Hero />
      <Categories />
      <Products addToCart={addToCart} />
      <HowItWorks />
      <Offers />
      <Testimonials />
      <Footer />
    </>
  )
}

export default App