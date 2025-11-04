import React, { useState } from 'react';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import './ProductSelection.css';

const ProductSelection = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [deliveryOption, setDeliveryOption] = useState('standard');
  const [currentStep, setCurrentStep] = useState(1);
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);

  // New states for checkout process
  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    landmark: ''
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const categories = [
    {
      id: 1,
      name: 'Hair Care',
      description: 'Professional hair products for all hair types',
      image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '💇'
    },
    {
      id: 2,
      name: 'Skin Care',
      description: 'Premium skincare for radiant complexion',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '✨'
    },
    {
      id: 3,
      name: 'Makeup',
      description: 'Luxury makeup and cosmetics',
      image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '💄'
    },
    {
      id: 4,
      name: 'Tools & Accessories',
      description: 'Professional beauty tools and accessories',
      image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🛠️'
    },
    {
      id: 5,
      name: 'Fragrances',
      description: 'Luxury perfumes and body mists',
      image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🌸'
    },
    {
      id: 6,
      name: 'Bath & Body',
      description: 'Luxurious bath and body products',
      image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      icon: '🛁'
    }
  ];

  const products = {
    1: [ // Hair Care products
      {
        id: 1,
        name: 'Keratin Smooth Shampoo',
        description: 'Professional keratin-infused shampoo for smooth, frizz-free hair',
        price: '₹1200',
        rating: '4.8',
        reviews: '234',
        image: 'https://i.pinimg.com/1200x/a8/46/4a/a8464af3abc97a94c34c4a412c93b4cc.jpg',
        benefits: ['Reduces Frizz', 'Adds Shine', 'Strengthens Hair'],
        size: '250ml'
      },
      {
        id: 2,
        name: 'Color Protect Conditioner',
        description: 'Advanced color protection formula for vibrant, long-lasting color',
        price: '₹1400',
        rating: '4.7',
        reviews: '189',
        image: 'https://i.pinimg.com/736x/09/67/32/096732c1e2d6364deff6a6ddf52a1fae.jpg',
        benefits: ['Color Protection', 'Moisturizes', 'Prevents Fade'],
        size: '250ml'
      },
      {
        id: 3,
        name: 'Hair Growth Serum',
        description: 'Clinical-strength serum for promoting hair growth and thickness',
        price: '₹2500',
        rating: '4.9',
        reviews: '156',
        image: 'https://i.pinimg.com/736x/ab/88/53/ab88537b53d818be3653857ced1fde91.jpg',
        benefits: ['Promotes Growth', 'Reduces Hair Fall', 'Strengthens Roots'],
        size: '30ml'
      },
      {
        id: 4,
        name: 'Volume Boosting Mousse',
        description: 'Lightweight mousse for incredible volume and hold',
        price: '₹900',
        rating: '4.5',
        reviews: '278',
        image: 'https://i.pinimg.com/1200x/c1/ce/be/c1cebe8b50de2a20dc3f7d824f185efb.jpg',
        benefits: ['Adds Volume', 'Lightweight', 'Long-lasting Hold'],
        size: '200ml'
      },
      {
        id: 5,
        name: 'Hair Setting Spray',
        description: 'Inspired by modern beauty and backed by science.',
        price: '₹1200',
        rating: '4.5',
        reviews: '233',
        image: 'https://i.pinimg.com/736x/c3/5d/bf/c35dbfa3b33c1c72dab7239ca475cde4.jpg',
        benefits: ['Long-lasting hold', 'Frizz Control', 'Natural Shine'],
        size: '200ml'
      },
       {
        id: 6,
        name: 'Anti Dandruff Shampoo',
        description: 'Transform your hair with Bare Anatomys Anti-Dandruff Shampoo.',
        price: '₹1300',
        rating: '4.6',
        reviews: '400',
        image: 'https://i.pinimg.com/736x/4c/9b/a9/4c9ba98328a5a0439067ddaf865032e5.jpg',
        benefits: ['Eliminates Dandruff', 'Soothes Itchy Scalp', 'Controls excess oil'],
        size: '200ml'
      }
    ],
    2: [ // Skin Care products
      {
        id: 1,
        name: 'Vitamin C Serum',
        description: 'Potent antioxidant serum for bright, even-toned skin',
        price: '₹1800',
        rating: '4.8',
        reviews: '312',
        image: 'https://i.pinimg.com/1200x/39/2b/38/392b385eef9b38ae633b87e105cc9c55.jpg',
        benefits: ['Brightens Skin', 'Reduces Dark Spots', 'Anti-aging'],
        size: '30ml'
      },
      {
        id: 2,
        name: 'Hyaluronic Acid Moisturizer',
        description: 'Intense hydration with hyaluronic acid for plump, dewy skin',
        price: '₹1600',
        rating: '4.7',
        reviews: '267',
        image: 'https://i.pinimg.com/736x/68/22/b0/6822b093798ce1d3c5016bf58b54c616.jpg',
        benefits: ['Deep Hydration', 'Plumps Skin', 'Non-greasy'],
        size: '50ml'
      },
      {
        id: 3,
        name: 'AHA/BHA Exfoliating Toner',
        description: 'Professional-grade exfoliating toner for smooth texture',
        price: '₹2200',
        rating: '4.9',
        reviews: '198',
        image: 'https://i.pinimg.com/1200x/c4/57/f3/c457f39fdb563ed9d935c41cbec76379.jpg',
        benefits: ['Exfoliates', 'Refines Pores', 'Smooths Texture'],
        size: '150ml'
      },
      {
        id: 4,
        name: 'Sunscreen SPF 50+',
        description: 'Broad spectrum protection with lightweight finish',
        price: '₹1400',
        rating: '4.6',
        reviews: '423',
        image: 'https://i.pinimg.com/736x/ee/e8/81/eee881043d911e0ae17b9c750786289b.jpg',
        benefits: ['UV Protection', 'Lightweight', 'Non-comedogenic'],
        size: '60ml'
      },
      {
        id: 5,
        name: 'Foaming Cleanser',
        description: 'The scent-free Soon Jung pH 5.5 Foam Cleanser is formulated with soothing panthenol and madecassoside',
        price: '₹1500',
        rating: '4.7',
        reviews: '544',
        image: 'https://i.pinimg.com/1200x/f9/39/0a/f9390af3a17df12c77cc829ccf846a00.jpg',
        benefits: ['Deep Cleanzing', 'Gentle On Skin', 'Refines pores'],
        size: '60ml'
      },
      {
        id: 6,
        name: 'Medicube Zero Pore Blackhead Mud Mask',
        description: 'Broad spectrum protection with lightweight finish',
        price: '₹1000',
        rating: '4.2',
        reviews: '420',
        image: 'https://i.pinimg.com/1200x/70/30/ed/7030ed57a8cf020182ac49b8c9fcbf8d.jpg',
        benefits: ['Instant Hydration', 'Brightens Skin', 'Controls Oil and Acne'],
        size: '60ml'
      }

    ],
    3: [ // Makeup products
      {
        id: 1,
        name: 'Liquid Foundation',
        description: 'Buildable coverage foundation with natural finish',
        price: '₹2800',
        rating: '4.7',
        reviews: '345',
        image: 'https://i.pinimg.com/736x/c5/39/48/c539481138a96e26728ff569315a751d.jpg',
        benefits: ['Buildable Coverage', 'Natural Finish', 'Long-wearing'],
        shades: '12 Shades'
      },
      {
        id: 2,
        name: 'Matte Lipstick',
        description: 'Velvety matte lipsticks in curated shades',
        price: '₹3200',
        rating: '4.9',
        reviews: '289',
        image: 'https://i.pinimg.com/736x/3e/b2/19/3eb2197e612ad54e316ea11261b4e4d0.jpg',
        benefits: ['Matte Finish', 'Transfer-proof', 'Creamy Texture'],
        shades: '6 Shades'
      },
      {
        id: 3,
        name: 'Eyeshadow Palette',
        description: 'Professional eyeshadow palette with 12 versatile shades',
        price: '₹4500',
        rating: '4.8',
        reviews: '234',
        image: 'https://i.pinimg.com/1200x/4f/3e/95/4f3e9570916107dead98cac0d18a7af0.jpg',
        benefits: ['Highly Pigmented', 'Blendable', 'Long-lasting'],
        shades: '12 Shades'
      },
      {
        id: 4,
        name: 'Setting Spray',
        description: 'Makeup setting spray for all-day wear',
        price: '₹1500',
        rating: '4.6',
        reviews: '178',
        image: 'https://i.pinimg.com/1200x/92/58/36/925836bfd43e6cd9ca547a600acf584b.jpg',
        benefits: ['Extends Wear', 'Refreshing', 'Fine Mist'],
        size: '100ml'
      },
      {
        id: 5,
        name: 'Soft Pinch Liquid Blush',
        description: 'Experience the artistry of effortless beauty with our Liquid Blush',
        price: '₹2000',
        rating: '4.8',
        reviews: '678',
        image: 'https://i.pinimg.com/736x/74/de/b7/74deb7c86195b4d0a95ed6f6dd8a0e29.jpg',
        benefits: ['Light weight', 'Long lasting', 'Non greasy'],
        size: '100ml'
      },
      {
        id: 6,
        name: 'Skin1004Light Cleansing Oil',
        description: 'Enriched with nourishing botanical extracts and antioxidants',
        price: '₹1000',
        rating: '4.9',
        reviews: '400',
        image: 'https://i.pinimg.com/736x/64/c8/ca/64c8caa2c10440db0cd37301ceb38332.jpg',
        benefits: ['Hydrating', 'Nourishing', 'Enhances Radiance'],
        size: '200ml'
      }
    ],
     4: [ // Tools and Accessories
      {
        id: 1,
        name: 'Makeup Brush',
        description: 'Essential for smooth and precise makeup application',
        price: '₹800',
        rating: '4.8',
        reviews: '312',
        image: 'https://i.pinimg.com/736x/b2/de/7e/b2de7e054c334bb50185f3ef39caf5f4.jpg',
        benefits: ['Even blending', 'professional finish'],
        quantity: '1'
      },
      {
        id: 2,
        name: 'Beauty Blender',
        description: 'Intense hydration with hyaluronic acid for plump, dewy skin',
        price: '₹160',
        rating: '4.7',
        reviews: '267',
        image: 'https://i.pinimg.com/736x/b5/ce/87/b5ce87d81c3abaa92a8a27dd7f9602dc.jpg',
        benefits: ['natural', 'airbrushed look'],
      },
      {
        id: 3,
        name: 'Eyebrow Tool',
        description: 'For shaping brows and curling lashes.',
        price: '₹220',
        rating: '4.9',
        reviews: '198',
        image: 'https://i.pinimg.com/736x/30/07/6b/30076b197afd71538c848ba35bb5c576.jpg',
        benefits: ['Enhances definition', 'lifts lashes'],
      },
      {
        id: 4,
        name: 'Facial Rollers',
        description: 'Used for facial massage and lymphatic drainage.',
        price: '₹900',
        rating: '4.6',
        reviews: '423',
        image: 'https://i.pinimg.com/1200x/24/f6/e9/24f6e9b61c49d4d2a647e7d66f0db656.jpg',
        benefits: ['Hygienic application','even product distribution'],
      },
      {
        id: 5,
        name: 'Hair Styling Tool',
        description: 'The scent-free Soon Jung pH 5.5 Foam Cleanser is formulated with soothing panthenol and madecassoside',
        price: '₹5000',
        rating: '4.7',
        reviews: '544',
        image: 'https://i.pinimg.com/736x/7e/8b/3c/7e8b3c9661c067f69dd288293ec960ce.jpg',
        benefits: ['Manageable', 'Stylish'],
      },
      {
        id: 6,
        name: 'Cotton Pads',
        description: 'Used for toners, cleansers, and makeup removal',
        price: '₹199',
        rating: '4.2',
        reviews: '420',
        image: 'https://i.pinimg.com/736x/de/41/b4/de41b44459bbf81b49ff20603d17f957.jpg',
        benefits: ['Gentle', 'Clean'],
      }
    ]
  };

  const variants = {
    1: {
      1: [
        { id: 1, name: '250ml', price: '₹1200', originalPrice: '₹1500', discount: '20% off' },
        { id: 2, name: '500ml', price: '₹2000', originalPrice: '₹2800', discount: '29% off', bestValue: true },
        { id: 3, name: '1L', price: '₹3500', originalPrice: '₹5000', discount: '30% off' }
      ],
      2: [
        { id: 1, name: '250ml', price: '₹1400', originalPrice: '₹1800', discount: '22% off' },
        { id: 2, name: '500ml', price: '₹2400', originalPrice: '₹3200', discount: '25% off', bestValue: true }
      ]
    }
  };

  const deliveryOptions = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      description: '4-7 business days',
      price: '₹50',
      freeAbove: 'Free above ₹2000'
    },
    {
      id: 'express',
      name: 'Express Delivery',
      description: '2-3 business days',
      price: '₹150',
      freeAbove: 'Free above ₹5000'
    },
    {
      id: 'same-day',
      name: 'Same Day Delivery',
      description: 'Delivery within 4 hours',
      price: '₹300',
      freeAbove: 'Not available'
    }
  ];

  const paymentMethods = [
    {
      id: 'credit-card',
      name: 'Credit Card',
      icon: '💳',
      description: 'Pay with your credit card'
    },
    {
      id: 'debit-card',
      name: 'Debit Card',
      icon: '💳',
      description: 'Pay with your debit card'
    },
    {
      id: 'upi',
      name: 'UPI Payment',
      icon: '📱',
      description: 'Pay using UPI apps'
    },
    {
      id: 'net-banking',
      name: 'Net Banking',
      icon: '🏦',
      description: 'Pay through net banking'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      icon: '💰',
      description: 'Pay when you receive the order'
    }
  ];

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setSelectedProduct(null);
    setSelectedVariant(null);
    setCurrentStep(2);
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setSelectedVariant(null);
    setCurrentStep(3);
  };

  const handleVariantSelect = (variant) => {
    setSelectedVariant(variant);
  };

  const handleQuantityChange = (change) => {
    setSelectedQuantity(prev => {
      const newQuantity = prev + change;
      return newQuantity < 1 ? 1 : newQuantity > 10 ? 10 : newQuantity;
    });
  };

  const handleDeliverySelect = (option) => {
    setDeliveryOption(option);
  };

  const handleAddToCart = (product = null, variant = null, quantity = 1) => {
    const itemToAdd = product || selectedProduct;
    const variantToAdd = variant || selectedVariant;
    const quantityToAdd = quantity || selectedQuantity;

    if (itemToAdd) {
      const itemId = `${itemToAdd.id}-${variantToAdd?.id || 'standard'}`;
      
      const existingItemIndex = cartItems.findIndex(item => 
        `${item.product.id}-${item.variant?.id || 'standard'}` === itemId
      );

      if (existingItemIndex !== -1) {
        setCartItems(prev => prev.map((item, index) => {
          if (index === existingItemIndex) {
            const newQuantity = item.quantity + quantityToAdd;
            const finalQuantity = newQuantity > 10 ? 10 : newQuantity;
            return {
              ...item,
              quantity: finalQuantity
            };
          }
          return item;
        }));
        
        const existingItem = cartItems[existingItemIndex];
        const newTotalQuantity = existingItem.quantity + quantityToAdd;
        const finalQuantity = newTotalQuantity > 10 ? 10 : newTotalQuantity;
        
        toast.info(`✅ ${itemToAdd.name} quantity updated!
Variant: ${variantToAdd?.name || 'Standard'}
New Quantity: ${finalQuantity}`, {
  position: "top-center",
  autoClose: 3000,
  theme: "colored",
});
      } else {
        const cartItem = {
          id: Date.now(),
          product: itemToAdd,
          variant: variantToAdd,
          quantity: quantityToAdd,
          price: parseInt((variantToAdd?.price || itemToAdd.price).replace('₹', '')),
          addedAt: new Date().toISOString()
        };

        setCartItems(prev => [...prev, cartItem]);
        
        toast.info(
  `✅ ${itemToAdd.name} added to cart!
Variant: ${variantToAdd?.name || 'Standard'}
Quantity: ${quantityToAdd}
Price: ₹${variantToAdd?.price || itemToAdd.price}`,
  {
    position: "top-center",
    autoClose: 3000,
    theme: "colored",
  }
);

      }
    }
  };

  const handleQuickAddToCart = (product, e) => {
    e.stopPropagation();
    handleAddToCart(product, null, 1);
  };

  const calculateTotal = () => {
    const productPrice = parseInt(selectedVariant?.price.replace('₹', '') || selectedProduct.price.replace('₹', ''));
    const deliveryPrice = deliveryOption === 'standard' ? 50 : deliveryOption === 'express' ? 150 : 300;
    return (productPrice * selectedQuantity) + deliveryPrice;
  };

  const calculateCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getDeliveryPrice = () => {
    const total = calculateCartTotal();
    if (total > 2000) return 0;
    return deliveryOption === 'standard' ? 50 : deliveryOption === 'express' ? 150 : 300;
  };

  const calculateFinalTotal = () => {
    return calculateCartTotal() + getDeliveryPrice();
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId));
  };

  const updateCartQuantity = (itemId, change) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        return {
          ...item,
          quantity: newQuantity < 1 ? 1 : newQuantity > 10 ? 10 : newQuantity
        };
      }
      return item;
    }));
  };

  const goToStep = (step) => {
    if (step < currentStep) {
      setCurrentStep(step);
    }
  };

  const handleAddressChange = (field, value) => {
    setDeliveryAddress(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentSelect = (method) => {
    setPaymentMethod(method);
  };

  const proceedToCheckout = () => {
    if (cartItems.length === 0) {
      toast.info('Your cart is empty!');
      return;
    }
    setCurrentStep(5);
    setShowCart(false);
  };

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.warn('Your cart is empty!');
      return;
    }

    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    const missingFields = requiredFields.filter(field => !deliveryAddress[field]);
    
    if (missingFields.length > 0) {
      toast.warn('Please fill in all required delivery address fields.');
      return;
    }

    if (!paymentMethod) {
      toast.warn('Please select a payment method.');
      return;
    }

    setOrderPlaced(true);
    setTimeout(() => {
      alert(`Order placed successfully!\n\nOrder ID: ORD${Date.now()}\nTotal Amount: ₹${calculateFinalTotal()}\n\nThank you for your purchase!`);
      setCartItems([]);
      setShowCart(false);
      setOrderPlaced(false);
      setCurrentStep(6);
    }, 2000);
  };

  const handleContinueShopping = () => {
    setCurrentStep(1);
    setOrderPlaced(false);
    setDeliveryAddress({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: '',
      landmark: ''
    });
    setPaymentMethod('');
  };

  return (
    <div className="product-selection">
      {/* Cart Icon */}
      <div className="cart-icon" onClick={() => setShowCart(true)}>
        <span className="cart-badge">{cartItems.length}</span>
        🛒
      </div>

      {/* Shopping Cart Sidebar */}
      {showCart && (
        <div className="cart-sidebar">
          <div className="cart-header">
            <h3>Your Shopping Cart</h3>
            <button className="close-cart" onClick={() => setShowCart(false)}>×</button>
          </div>
          
          <div className="cart-content">
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <span>🛒</span>
                <p>Your cart is empty</p>
                <button className="continue-shopping" onClick={() => setShowCart(false)}>
                  Continue Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map(item => (
                    <div key={item.id} className="cart-item">
                      <div 
                        className="cart-item-image"
                        style={{ backgroundImage: `url(${item.product.image})` }}
                      ></div>
                      <div className="cart-item-details">
                        <h5>{item.product.name}</h5>
                        <p>{item.variant?.name || 'Standard'}</p>
                        <div className="cart-item-price">₹{item.price * item.quantity}</div>
                      </div>
                      <div className="cart-item-controls">
                        <div className="cart-quantity">
                          <button onClick={() => updateCartQuantity(item.id, -1)}>-</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, 1)}>+</button>
                        </div>
                        <button 
                          className="remove-item"
                          onClick={() => removeFromCart(item.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="cart-summary">
                  <div className="cart-total">
                    <span>Total:</span>
                    <span>₹{calculateCartTotal()}</span>
                  </div>
                  <button className="checkout-btn" onClick={proceedToCheckout}>
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Overlay for cart */}
      {showCart && <div className="cart-overlay" onClick={() => setShowCart(false)}></div>}

      <div className="container">
        <div className="selection-content">
          <div className="selection-header">
            <h1>Discover Premium Beauty Products</h1>
            <p className="subtitle">Shop our curated collection of professional beauty essentials</p>
          </div>

          {/* Progress Steps */}
          <div className="progress-steps">
            <div 
              className={`step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}
              onClick={() => goToStep(1)}
            >
              <span>{currentStep > 1 ? '✓' : '1'}</span>
              <p>Category</p>
            </div>
            <div 
              className={`step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}
              onClick={() => goToStep(2)}
            >
              <span>{currentStep > 2 ? '✓' : '2'}</span>
              <p>Product</p>
            </div>
            <div 
              className={`step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}
              onClick={() => goToStep(3)}
            >
              <span>{currentStep > 3 ? '✓' : '3'}</span>
              <p>Options</p>
            </div>
            <div 
              className={`step ${currentStep >= 4 ? 'active' : ''} ${currentStep > 4 ? 'completed' : ''}`}
              onClick={() => goToStep(4)}
            >
              <span>{currentStep > 4 ? '✓' : '4'}</span>
              <p>Delivery</p>
            </div>
            <div className={`step ${currentStep >= 5 ? 'active' : ''}`}>
              <span>5</span>
              <p>Checkout</p>
            </div>
            <div className={`step ${currentStep >= 6 ? 'active' : ''}`}>
              <span>6</span>
              <p>Confirm</p>
            </div>
          </div>

          <div className="selection-steps-full">
            {/* Step 1: Category Selection */}
            {currentStep === 1 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Browse Categories</h3>
                  <p>Select a category to explore products</p>
                </div>
                <div className="category-grid">
                  {categories.map(category => (
                    <div
                      key={category.id}
                      className={`category-card ${selectedCategory?.id === category.id ? 'selected' : ''}`}
                      onClick={() => handleCategorySelect(category)}
                    >
                      <div 
                        className="category-image"
                        style={{ backgroundImage: `url(${category.image})` }}
                      >
                        <div className="category-overlay">
                          <div className="category-icon">{category.icon}</div>
                          <h4 className="category-name">{category.name}</h4>
                          <p className="category-description">{category.description}</p>
                          <div className="category-cta">
                            <span>Explore Products →</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Product Selection */}
            {currentStep === 2 && selectedCategory && (
              <div className="step-content">
                <div className="step-header">
                  <h3>{selectedCategory.name} Products</h3>
                  <p>Choose your preferred product</p>
                </div>

                <div className="product-grid">
                  {products[selectedCategory.id]?.map(product => (
                    <div
                      key={product.id}
                      className={`product-card ${selectedProduct?.id === product.id ? 'selected' : ''}`}
                      onClick={() => handleProductSelect(product)}
                    >
                      <div 
                        className="product-image"
                        style={{ backgroundImage: `url(${product.image})` }}
                      ></div>
                      <div className="product-content">
                        <div className="product-header">
                          <h5>{product.name}</h5>
                          <span className="product-price">{product.price}</span>
                        </div>
                        <p className="product-description">{product.description}</p>
                        <div className="product-rating">
                          <span className="rating-stars">⭐ {product.rating}</span>
                          <span className="rating-reviews">({product.reviews} reviews)</span>
                        </div>
                        <div className="product-benefits">
                          {product.benefits.map((benefit, index) => (
                            <span key={index} className="benefit-tag">✓ {benefit}</span>
                          ))}
                        </div>
                        <div className="product-specs">
                          <span className="spec">{product.size || product.shades || product.quantity}</span>
                        </div>
                        <div className="product-actions">
                          <button 
                            className="quick-add-btn"
                            onClick={(e) => handleQuickAddToCart(product, e)}
                          >
                            🛒 Add to Cart
                          </button>
                          <button 
                            className="view-details-btn"
                            onClick={() => handleProductSelect(product)}
                          >
                            View Details →
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(1)}
                  >
                    ← Back to Categories
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Product Options */}
            {currentStep === 3 && selectedProduct && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Customize Your Product</h3>
                  <p>Select variant and quantity</p>
                </div>

                <div className="product-detail-container">
                  <div className="product-detail-main">
                    <div 
                      className="product-detail-image"
                      style={{ backgroundImage: `url(${selectedProduct.image})` }}
                    ></div>
                    <div className="product-detail-info">
                      <h4>{selectedProduct.name}</h4>
                      <p className="product-detail-description">{selectedProduct.description}</p>
                      <div className="product-rating-large">
                        <span className="rating">⭐ {selectedProduct.rating}</span>
                        <span className="reviews">({selectedProduct.reviews} reviews)</span>
                      </div>
                      <div className="product-benefits-list">
                        {selectedProduct.benefits.map((benefit, index) => (
                          <div key={index} className="benefit-item">
                            <span>✓</span>
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Variant Selection */}
                  <div className="variant-section">
                    <h5>Select Size</h5>
                    <div className="variant-options">
                      {variants[selectedCategory.id]?.[selectedProduct.id]?.map(variant => (
                        <div
                          key={variant.id}
                          className={`variant-option ${selectedVariant?.id === variant.id ? 'selected' : ''} ${variant.bestValue ? 'best-value' : ''}`}
                          onClick={() => handleVariantSelect(variant)}
                        >
                          {variant.bestValue && <div className="best-value-badge">Best Value</div>}
                          <div className="variant-name">{variant.name}</div>
                          <div className="variant-pricing">
                            <span className="variant-price">{variant.price}</span>
                            <span className="variant-original-price">{variant.originalPrice}</span>
                            <span className="variant-discount">{variant.discount}</span>
                          </div>
                        </div>
                      )) || (
                        <div
                          className="variant-option selected"
                          onClick={() => handleVariantSelect({ name: 'Standard', price: selectedProduct.price })}
                        >
                          <div className="variant-name">Standard</div>
                          <div className="variant-pricing">
                            <span className="variant-price">{selectedProduct.price}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Quantity Selection */}
                  <div className="quantity-section">
                    <h5>Quantity</h5>
                    <div className="quantity-selector">
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(-1)}
                      >
                        -
                      </button>
                      <span className="quantity-display">{selectedQuantity}</span>
                      <button 
                        className="quantity-btn"
                        onClick={() => handleQuantityChange(1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <div className="add-to-cart-section">
                    <button 
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart()}
                    >
                      🛒 Add to Cart - {selectedVariant?.price || selectedProduct.price}
                    </button>
                  </div>
                </div>

                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(2)}
                  >
                    ← Back to Products
                  </button>
                  <button 
                    className="continue-btn"
                    onClick={() => setCurrentStep(4)}
                  >
                    Continue to Delivery
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Delivery Options */}
            {currentStep === 4 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Delivery Options</h3>
                  <p>Choose how you'd like to receive your order</p>
                </div>

                <div className="delivery-container">
                  <div className="delivery-options">
                    {deliveryOptions.map(option => (
                      <div
                        key={option.id}
                        className={`delivery-option ${deliveryOption === option.id ? 'selected' : ''}`}
                        onClick={() => handleDeliverySelect(option.id)}
                      >
                        <div className="delivery-radio">
                          <div className={`radio-circle ${deliveryOption === option.id ? 'selected' : ''}`}></div>
                        </div>
                        <div className="delivery-info">
                          <h5>{option.name}</h5>
                          <p>{option.description}</p>
                          <div className="delivery-pricing">
                            <span className="delivery-price">{option.price}</span>
                            <span className="delivery-free">{option.freeAbove}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="continue-section">
                  <button 
                    className="back-btn"
                    onClick={() => setCurrentStep(3)}
                  >
                    ← Back to Options
                  </button>
                  <button 
                    className="continue-btn"
                    onClick={() => setCurrentStep(5)}
                  >
                    Continue to Checkout
                  </button>
                </div>
              </div>
            )}

            {/* Step 5: Checkout - Delivery Address & Payment */}
            {currentStep === 5 && (
              <div className="step-content">
                <div className="step-header">
                  <h3>Checkout</h3>
                  <p>Enter your delivery details and payment method</p>
                </div>

                <div className="checkout-container">
                  <div className="checkout-sections">
                    {/* Delivery Address Section */}
                    <div className="checkout-section">
                      <h4>Delivery Address</h4>
                      <div className="address-form">
                        <div className="form-row">
                          <div className="form-group">
                            <label>Full Name *</label>
                            <input
                              type="text"
                              value={deliveryAddress.fullName}
                              onChange={(e) => handleAddressChange('fullName', e.target.value)}
                              placeholder="Enter your full name"
                            />
                          </div>
                          <div className="form-group">
                            <label>Email *</label>
                            <input
                              type="email"
                              value={deliveryAddress.email}
                              onChange={(e) => handleAddressChange('email', e.target.value)}
                              placeholder="Enter your email"
                            />
                          </div>
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>Phone Number *</label>
                            <input
                              type="tel"
                              value={deliveryAddress.phone}
                              onChange={(e) => handleAddressChange('phone', e.target.value)}
                              placeholder="Enter your phone number"
                            />
                          </div>
                          <div className="form-group">
                            <label>Pincode *</label>
                            <input
                              type="text"
                              value={deliveryAddress.pincode}
                              onChange={(e) => handleAddressChange('pincode', e.target.value)}
                              placeholder="Enter pincode"
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Address *</label>
                          <textarea
                            value={deliveryAddress.address}
                            onChange={(e) => handleAddressChange('address', e.target.value)}
                            placeholder="Enter your complete address"
                            rows="3"
                          />
                        </div>
                        <div className="form-row">
                          <div className="form-group">
                            <label>City *</label>
                            <input
                              type="text"
                              value={deliveryAddress.city}
                              onChange={(e) => handleAddressChange('city', e.target.value)}
                              placeholder="Enter your city"
                            />
                          </div>
                          <div className="form-group">
                            <label>State *</label>
                            <input
                              type="text"
                              value={deliveryAddress.state}
                              onChange={(e) => handleAddressChange('state', e.target.value)}
                              placeholder="Enter your state"
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label>Landmark (Optional)</label>
                          <input
                            type="text"
                            value={deliveryAddress.landmark}
                            onChange={(e) => handleAddressChange('landmark', e.target.value)}
                            placeholder="Enter nearby landmark"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Payment Method Section */}
                    <div className="checkout-section">
                      <h4>Payment Method</h4>
                      <div className="payment-options">
                        {paymentMethods.map(method => (
                          <div
                            key={method.id}
                            className={`payment-option ${paymentMethod === method.id ? 'selected' : ''}`}
                            onClick={() => handlePaymentSelect(method.id)}
                          >
                            <div className="payment-radio">
                              <div className={`radio-circle ${paymentMethod === method.id ? 'selected' : ''}`}></div>
                            </div>
                            <div className="payment-info">
                              <div className="payment-icon">{method.icon}</div>
                              <div className="payment-details">
                                <h5>{method.name}</h5>
                                <p>{method.description}</p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Summary */}
                    <div className="checkout-section">
                      <h4>Order Summary</h4>
                      <div className="order-summary-checkout">
                        <div className="order-items">
                          {cartItems.map(item => (
                            <div key={item.id} className="order-item">
                              <div className="item-info">
                                <span className="item-name">{item.product.name}</span>
                                <span className="item-variant">{item.variant?.name || 'Standard'} × {item.quantity}</span>
                              </div>
                              <span className="item-price">₹{item.price * item.quantity}</span>
                            </div>
                          ))}
                        </div>
                        <div className="order-totals">
                          <div className="total-row">
                            <span>Subtotal:</span>
                            <span>₹{calculateCartTotal()}</span>
                          </div>
                          <div className="total-row">
                            <span>Delivery:</span>
                            <span>
                              {getDeliveryPrice() === 0 ? 'FREE' : `₹${getDeliveryPrice()}`}
                            </span>
                          </div>
                          <div className="total-row grand-total">
                            <span>Total Amount:</span>
                            <span>₹{calculateFinalTotal()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="checkout-actions">
                    <button 
                      className="back-btn"
                      onClick={() => setCurrentStep(4)}
                    >
                      ← Back to Delivery
                    </button>
                    <button 
                      className="confirm-order-btn"
                      onClick={handleCheckout}
                      disabled={orderPlaced}
                    >
                      {orderPlaced ? 'Processing...' : '💳 Place Order'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 6: Order Confirmation */}
            {currentStep === 6 && (
              <div className="step-content">
                <div className="order-confirmation">
                  <div className="confirmation-icon">✅</div>
                  <h3>Order Confirmed!</h3>
                  <p>Thank you for your purchase. Your order has been successfully placed.</p>
                  
                  <div className="order-details-confirm">
                    <div className="detail-item">
                      <span>Order ID:</span>
                      <span>ORD{Date.now()}</span>
                    </div>
                    <div className="detail-item">
                      <span>Total Amount:</span>
                      <span>₹{calculateFinalTotal()}</span>
                    </div>
                    <div className="detail-item">
                      <span>Delivery To:</span>
                      <span>{deliveryAddress.fullName}, {deliveryAddress.city}</span>
                    </div>
                    <div className="detail-item">
                      <span>Expected Delivery:</span>
                      <span>
                        {deliveryOption === 'same-day' ? 'Today' : 
                         deliveryOption === 'express' ? '2-3 business days' : '4-7 business days'}
                      </span>
                    </div>
                  </div>

                  <button 
                    className="continue-shopping-btn"
                    onClick={handleContinueShopping}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ProductSelection;