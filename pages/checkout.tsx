import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { supabase, uploadPaymentProof as uploadPaymentProofUtil } from '../lib/supabase';

type PaymentMethod = 'card' | 'cash' | 'mobile';

type CheckoutStep = 'address' | 'payment';

export default function Checkout() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const uploadPaymentProof = async (file: File) => {
    try {
      return await uploadPaymentProofUtil(file);
    } catch (error) {
      console.error('Upload error:', error);
      throw new Error('Failed to upload payment proof');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let paymentProofUrl = null;

      // Upload payment proof if mobile payment
      if (paymentMethod === 'mobile') {
        if (!paymentProof) {
          alert('Please upload payment proof');
          setIsSubmitting(false);
          return;
        }

        try {
          paymentProofUrl = await uploadPaymentProof(paymentProof);
        } catch (error) {
          console.error('Payment proof upload failed:', error);
          alert('Failed to upload payment proof. Please try again.');
          setIsSubmitting(false);
          return;
        }
      }
      
      // Prepare order data
      const orderData = {
        items: items.map(({ id, name, price, quantity, instructions, image }) => ({ 
          id, 
          name, 
          price, 
          quantity, 
          instructions: instructions || null,
          image: image || null
        })),
        total_amount: totalPrice,
        status: paymentMethod === 'mobile' ? 'awaiting_verification' : 'pending',
        customer_name: formData.name,
        customer_email: formData.email,
        customer_phone: formData.phone,
        delivery_address: formData.address,
        city: formData.city,
        zip_code: formData.zipCode,
        payment_method: paymentMethod,
        payment_proof_url: paymentProofUrl,
        payment_proof_uploaded_at: paymentProofUrl ? new Date().toISOString() : null,
        payment_verified: false,
        created_at: new Date().toISOString()
      };

      const { error: insertError } = await supabase
        .from('orders')
        .insert([orderData]);

      if (insertError) {
        console.error('Order insertion error:', insertError);
        if (insertError.code === 'PGRST116') {
          throw new Error('Access denied. Please try again or contact support.');
        }
        throw new Error('Failed to place order. Please try again.');
      }



      clearCart();
      router.push('/order-success');
    } catch (error) {
      console.error('Order placement failed:', error);
      alert(error instanceof Error ? error.message : 'Order placement failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isAddressComplete = () => {
    return formData.name && formData.email && formData.phone && formData.address && formData.city && formData.zipCode;
  };

  const handleNextStep = () => {
    if (isAddressComplete()) {
      setCurrentStep('payment');
    } else {
      alert('Please fill in all address details before proceeding to payment.');
    }
  };

  const handleBackStep = () => {
    setCurrentStep('address');
  };

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 pt-24 pb-12">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-dark mb-4 font-heading">Your Cart is Empty</h1>
          <p className="text-dark/70 mb-8">Add some items to your cart before checking out.</p>
          <button
            onClick={() => router.push('/menu')}
            className="bg-peach text-dark px-8 py-3 rounded-full hover:bg-peach/80 transition-colors"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 sm:px-4 pt-24 pb-12">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-dark mb-8 sm:mb-12 font-heading">Checkout</h1>
      
      {/* Step Indicator */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-center space-x-4">
          <div className={`flex items-center ${currentStep === 'address' ? 'text-accent' : 'text-dark/50'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep === 'address' ? 'border-accent bg-accent text-light' : 'border-dark/30 text-dark/50'}`}>
              1
            </div>
            <span className="ml-2 font-medium">Address Details</span>
          </div>
          <div className="w-8 h-0.5 bg-dark/30"></div>
          <div className={`flex items-center ${currentStep === 'payment' ? 'text-accent' : 'text-dark/50'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${currentStep === 'payment' ? 'border-accent bg-accent text-light' : 'border-dark/30 text-dark/50'}`}>
              2
            </div>
            <span className="ml-2 font-medium">Payment</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-12">
        {/* Order Summary */}
        <div className="bg-light p-4 sm:p-6 rounded-lg shadow-md">
          <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-4 sm:mb-6 font-heading">Order Summary</h2>
          <div className="space-y-4 mb-4 sm:mb-6">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col xs:flex-row items-center gap-2 xs:gap-4">
                {item.image && (
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-grow w-full">
                  <h3 className="font-medium text-dark text-base sm:text-lg font-heading">{item.name}</h3>
                  {item.instructions && (
                    <p className="text-xs sm:text-sm text-dark/70">Note: {item.instructions}</p>
                  )}
                  <p className="text-xs sm:text-sm text-dark/70">Qty: {item.quantity}</p>
                </div>
                <p className="font-medium text-dark text-sm sm:text-base">
                  PKR {item.price * item.quantity}
                </p>
              </div>
            ))}
          </div>
          <div className="border-t border-secondary/20 pt-2 sm:pt-4">
            <div className="flex justify-between items-center text-lg sm:text-xl font-bold text-dark">
              <span>Total</span>
              <span>PKR {totalPrice}</span>
            </div>
          </div>
        </div>

        {/* Checkout Form - Changes based on current step */}
        <div className="bg-light p-4 sm:p-6 rounded-lg shadow-md">
          {currentStep === 'address' ? (
            <>
              <h2 className="text-xl sm:text-2xl font-semibold text-dark mb-4 sm:mb-6 font-heading">Delivery Details</h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-dark font-medium mb-2">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-medium mb-2">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-medium mb-2">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-dark font-medium mb-2">ZIP Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      required
                      className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleNextStep}
                  disabled={!isAddressComplete()}
                  className={`w-full py-3 rounded-lg transition-all btn-primary ${
                    !isAddressComplete() ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  Continue to Payment
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold text-dark font-heading">Payment Method</h2>
                <button
                  type="button"
                  onClick={handleBackStep}
                  className="text-accent hover:text-accent/80 transition-colors text-sm"
                >
                  ← Back to Address
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-4 mb-4 sm:mb-6">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-lg border-2 transition-colors min-w-0 whitespace-normal break-words text-center ${
                      paymentMethod === 'card'
                        ? 'border-accent bg-accent/10'
                        : 'border-dark/20 hover:border-accent'
                    }`}
                  >
                    <div className="text-center">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      <span className="text-sm font-medium block">Credit Card</span>
                      <p className="text-xs text-dark/70 mt-1">(Coming Soon)</p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('mobile')}
                    className={`p-4 rounded-lg border-2 transition-colors min-w-0 whitespace-normal break-words text-center ${
                      paymentMethod === 'mobile'
                        ? 'border-accent bg-accent/10'
                        : 'border-dark/20 hover:border-accent'
                    }`}
                  >
                    <div className="text-center">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm font-medium block whitespace-normal break-words leading-tight">EasyPaisa/JazzCash</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`p-4 rounded-lg border-2 transition-colors min-w-0 whitespace-normal break-words text-center ${
                      paymentMethod === 'cash'
                        ? 'border-accent bg-accent/10'
                        : 'border-dark/20 hover:border-accent'
                    }`}
                  >
                    <div className="text-center">
                      <svg className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z" />
                      </svg>
                      <span className="text-sm font-medium block">Cash on Delivery</span>
                    </div>
                  </button>
                </div>

                {paymentMethod === 'card' ? (
                  <div className="bg-accent/10 p-6 rounded-lg text-center">
                    <p className="text-lg font-medium text-dark mb-2">Credit Card Payments Coming Soon!</p>
                    <p className="text-dark/70">We're working on enabling credit card payments. Please use Cash on Delivery or Mobile Payment for now.</p>
                  </div>
                ) : paymentMethod === 'cash' ? (
                  <div className="bg-accent/10 p-6 rounded-lg text-center">
                    <p className="text-lg font-medium text-dark mb-2">Pay Cash on Delivery!</p>
                    <p className="text-dark/70">We may call you to confirm your order.</p>
                  </div>
                ) : paymentMethod === 'mobile' ? (
                  <div className="space-y-6">
                    <div className="bg-light/50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-dark mb-4">Mobile Payment Details</h4>
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-accent/10 p-4 rounded-lg">
                            <h5 className="font-medium text-dark mb-2">EasyPaisa</h5>
                            <p className="text-dark">Account Title: <span className="text-accent">KVTC - Khudee Cafe</span></p>
                            <p className="text-dark">Number: <span className="text-accent">0300-1234567</span></p>
                          </div>
                          <div className="bg-accent/10 p-4 rounded-lg">
                            <h5 className="font-medium text-dark mb-2">JazzCash</h5>
                            <p className="text-dark">Account Title: <span className="text-accent">KVTC - Khudee Cafe</span></p>
                            <p className="text-dark">Number: <span className="text-accent">0300-9876543</span></p>
                          </div>
                        </div>

                        <div className="bg-peach/10 p-4 rounded-lg">
                          <p className="text-dark/70 font-medium">⚠️ Important: Your order will be cancelled if payment proof is not provided or payment cannot be verified. We may call you to confirm your order.</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-dark font-medium mb-2">Upload Payment Proof*</label>
                      <input
                        type="file"
                        name="paymentProof"
                        accept="image/*"
                        required
                        className="w-full p-2 border border-secondary/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setPaymentProof(file);
                          }
                        }}
                      />
                      <p className="text-sm text-dark/70 mt-2">Please upload a clear screenshot of your payment confirmation</p>
                    </div>
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={isSubmitting || (paymentMethod === 'mobile' && !paymentProof)}
                  className={`w-full py-3 rounded-lg transition-all btn-primary ${
                    isSubmitting || (paymentMethod === 'mobile' && !paymentProof) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  {isSubmitting ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
} 