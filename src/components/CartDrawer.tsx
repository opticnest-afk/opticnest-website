import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, CheckCircle } from 'lucide-react';

export interface CartItem {
  product: {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    category: string;
  };
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemoveItem: (id: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shipping = 0; // Free premium shipping
  const gst = Math.round(subtotal * 0.18); // 18% GST (Standard in India)
  const total = subtotal + shipping; // GST is included in showroom pricing

  const handleCheckoutSubmit = () => {
    setCheckingOut(true);
    // Simulate premium payment processing
    setTimeout(() => {
      setCheckingOut(false);
      setCheckoutComplete(true);
    }, 2500);
  };

  const resetCheckoutState = () => {
    setCheckoutComplete(false);
    onClose();
  };

  const isMobile = window.innerWidth <= 768;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 999,
            }}
          />

          {/* Cart Sidebar Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              width: isMobile ? '100%' : '480px',
              height: '100vh',
              backgroundColor: 'rgba(10, 10, 10, 0.95)',
              backdropFilter: 'blur(30px)',
              borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 1000,
            }}
          >
            {/* Header */}
            <div style={{
              padding: '1.75rem 2rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <ShoppingBag size={20} color="var(--color-gold)" />
                <h2 style={{
                  fontSize: '1.25rem',
                  fontFamily: 'var(--font-title)',
                  color: 'var(--color-white)',
                  fontWeight: 400,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  margin: 0
                }}>
                  Your Cart
                </h2>
                <span style={{
                  backgroundColor: 'rgba(242, 195, 25, 0.1)',
                  color: 'var(--color-gold)',
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  padding: '0.15rem 0.5rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(242, 195, 25, 0.2)'
                }}>
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)} Items
                </span>
              </div>
              
              <button 
                onClick={onClose}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-grey)',
                  cursor: 'pointer',
                  padding: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--color-white)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--color-grey)'}
              >
                <X size={20} />
              </button>
            </div>

            {/* Content Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 2rem' }}>
              {checkoutComplete ? (
                /* Success Screen */
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    padding: '2rem'
                  }}
                >
                  <CheckCircle size={64} color="var(--color-gold)" style={{ marginBottom: '1.5rem' }} />
                  <h3 style={{ fontSize: '1.5rem', color: 'var(--color-white)', fontFamily: 'var(--font-title)', fontWeight: 300, marginBottom: '1rem' }}>
                    ORDER CONFIRMED
                  </h3>
                  <p style={{ color: 'var(--color-grey)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '2.5rem', maxWidth: '300px' }}>
                    Thank you for your premium purchase. A booking specialist will contact you shortly to coordinate home styling or custom lens measurements.
                  </p>
                  <button 
                    onClick={resetCheckoutState}
                    className="btn-primary"
                    style={{ padding: '0.85rem 2rem' }}
                  >
                    CONTINUE SHOPPING
                  </button>
                </motion.div>
              ) : checkingOut ? (
                /* Loading / Processing Screen */
                <div style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    border: '3px solid rgba(242, 195, 25, 0.1)',
                    borderTop: '3px solid var(--color-gold)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                    marginBottom: '1.5rem'
                  }} />
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--color-white)', fontFamily: 'var(--font-title)', letterSpacing: '0.1em', fontWeight: 300 }}>
                    PROCESSING PAYMENT
                  </h3>
                  <p style={{ color: 'var(--color-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                    Securing payment gateway connection...
                  </p>
                </div>
              ) : cartItems.length === 0 ? (
                /* Empty Cart Screen */
                <div style={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  color: 'var(--color-muted)',
                  paddingBottom: '4rem'
                }}>
                  <ShoppingBag size={48} strokeWidth={1} style={{ opacity: 0.3, marginBottom: '1.5rem' }} />
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--color-white)', fontFamily: 'var(--font-title)', fontWeight: 300, marginBottom: '0.5rem' }}>
                    YOUR BAG IS EMPTY
                  </h3>
                  <p style={{ fontSize: '0.85rem', maxWidth: '240px', lineHeight: 1.5, marginBottom: '2rem' }}>
                    Browse our luxury collections and add your signature frames to get started.
                  </p>
                  <button 
                    onClick={onClose} 
                    className="btn-secondary" 
                    style={{ padding: '0.75rem 2rem', fontSize: '0.8rem' }}
                  >
                    DISCOVER STYLES
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {cartItems.map((item) => (
                    <motion.div 
                      key={item.product.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      style={{
                        display: 'flex',
                        gap: '1.25rem',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.04)'
                      }}
                    >
                      {/* Product Image */}
                      <div style={{
                        width: '90px',
                        height: '75px',
                        backgroundColor: '#151515',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        borderRadius: '8px',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          style={{ width: '80%', height: '80%', objectFit: 'contain' }}
                        />
                      </div>

                      {/* Details */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600, letterSpacing: '0.1em' }}>
                            {item.product.brand}
                          </span>
                          <h4 style={{ fontSize: '0.9rem', color: 'var(--color-white)', fontWeight: 500, margin: '0.1rem 0 0.35rem 0', lineHeight: 1.4 }}>
                            {item.product.name}
                          </h4>
                        </div>

                        {/* Actions Row */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          {/* Quantity Selector */}
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            borderRadius: '6px',
                            backgroundColor: 'rgba(255, 255, 255, 0.01)',
                            padding: '0.15rem'
                          }}>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-grey)',
                                padding: '0.25rem 0.4rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center'
                              }}
                            >
                              <Minus size={10} />
                            </button>
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-white)', width: '24px', textAlign: 'center', fontWeight: 500 }}>
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'var(--color-grey)',
                                padding: '0.25rem 0.4rem',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center'
                              }}
                            >
                              <Plus size={10} />
                            </button>
                          </div>

                          {/* Price */}
                          <span style={{ fontSize: '0.95rem', color: 'var(--color-white)', fontWeight: 600 }}>
                            ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: 'rgba(255, 255, 255, 0.25)',
                          cursor: 'pointer',
                          alignSelf: 'flex-start',
                          padding: '0.25rem',
                          transition: 'color 0.2s ease',
                          display: 'flex',
                          alignItems: 'center'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#ff6666'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255, 255, 255, 0.25)'}
                      >
                        <Trash2 size={14} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Pricing Summary */}
            {cartItems.length > 0 && !checkoutComplete && !checkingOut && (
              <div style={{
                padding: '2rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                backgroundColor: 'rgba(5, 5, 5, 0.4)'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--color-grey)' }}>
                    <span>Subtotal</span>
                    <span style={{ color: 'var(--color-white)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--color-grey)' }}>
                    <span>GST (18% Included)</span>
                    <span style={{ color: 'var(--color-muted)' }}>₹{gst.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--color-grey)' }}>
                    <span>Premium Shipping</span>
                    <span style={{ color: 'var(--color-gold)', fontWeight: 600 }}>FREE</span>
                  </div>
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.1rem',
                    color: 'var(--color-white)',
                    fontWeight: 600,
                    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                    paddingTop: '1rem',
                    marginTop: '0.25rem'
                  }}>
                    <span>Total</span>
                    <span style={{ color: 'var(--color-gold)' }}>₹{total.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckoutSubmit}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    padding: '1rem',
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.75rem',
                    boxShadow: '0 10px 20px rgba(242, 195, 25, 0.15)'
                  }}
                >
                  <CreditCard size={16} />
                  PROCEED TO SECURE CHECKOUT
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
