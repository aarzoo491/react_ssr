'use client';

import { useState } from 'react';

export default function Checkout() {
  const [formData, setFormData] = useState({
    email: '',
    amount: '',
  });
  const [errors, setErrors] = useState<{ email?: string; amount?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: { email?: string; amount?: string } = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Amount validation
    if (!formData.amount) {
      newErrors.amount = 'Amount is required';
    } else if (isNaN(parseFloat(formData.amount)) || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ email: '', amount: '' });
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <main className="flex flex-col min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Checkout
          </h1>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Complete your purchase and join thousands of happy customers today!
          </p>
        </div>
      </section>

      {/* Checkout Form Section */}
      <section className="flex-grow py-16 sm:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-lg border border-purple-100 p-8 sm:p-12">
            {!isSubmitted ? (
              <>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">
                  Complete Your Order
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                        errors.email
                          ? 'border-red-300 bg-red-50'
                          : 'border-purple-200 bg-white hover:border-purple-300'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-2 text-sm text-red-600 flex items-center">
                        <span className="mr-2">⚠️</span>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Amount Field */}
                  <div>
                    <label htmlFor="amount" className="block text-sm font-semibold text-gray-700 mb-2">
                      Amount (USD)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
                      <input
                        type="number"
                        id="amount"
                        name="amount"
                        value={formData.amount}
                        onChange={handleChange}
                        placeholder="99.99"
                        step="0.01"
                        min="0"
                        className={`w-full pl-8 pr-4 py-3 rounded-lg border-2 transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                          errors.amount
                            ? 'border-red-300 bg-red-50'
                            : 'border-purple-200 bg-white hover:border-purple-300'
                        }`}
                      />
                    </div>
                    {errors.amount && (
                      <p className="mt-2 text-sm text-red-600 flex items-center">
                        <span className="mr-2">⚠️</span>
                        {errors.amount}
                      </p>
                    )}
                  </div>

                  {/* Order Summary */}
                  <div className="bg-white rounded-lg p-6 border border-purple-100 my-8">
                    <h3 className="font-bold text-lg text-gray-800 mb-4">Order Summary</h3>
                    <div className="space-y-3 text-gray-600 mb-4">
                      <div className="flex justify-between">
                        <span>Service Fee</span>
                        <span>{formData.amount ? `$${parseFloat(formData.amount).toFixed(2)}` : '$0.00'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span>FREE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (10%)</span>
                        <span>
                          {formData.amount
                            ? `$${(parseFloat(formData.amount) * 0.1).toFixed(2)}`
                            : '$0.00'}
                        </span>
                      </div>
                    </div>
                    <div className="border-t border-purple-200 pt-4">
                      <div className="flex justify-between text-lg font-bold text-gray-800">
                        <span>Total</span>
                        <span className="text-purple-600">
                          {formData.amount
                            ? `$${(parseFloat(formData.amount) * 1.1).toFixed(2)}`
                            : '$0.00'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-bold text-lg hover:shadow-lg transition-shadow"
                  >
                    Complete Purchase
                  </button>

                  {/* Security Note */}
                  <p className="text-center text-sm text-gray-600">
                    🔒 Your payment is secure and encrypted
                  </p>
                </form>
              </>
            ) : (
              /* Success Message */
              <div className="text-center py-12">
                <div className="inline-block mb-6">
                  <div className="text-6xl mb-4">🎉</div>
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl">
                    ✓
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-3">Order Confirmed!</h3>
                <p className="text-lg text-gray-600 mb-2">Thank you for your purchase, {formData.email}!</p>
                <p className="text-gray-600 mb-6">
                  A confirmation email has been sent to your email address.
                </p>
                <div className="inline-block px-6 py-3 bg-purple-100 border-2 border-purple-300 rounded-lg">
                  <p className="text-gray-700 font-semibold">
                    Total Amount: ${(parseFloat(formData.amount) * 1.1).toFixed(2)}
                  </p>
                </div>
                <p className="text-sm text-gray-500 mt-8">
                  You will be redirected shortly...
                </p>
              </div>
            )}
          </div>

          {/* Trust Badges */}
          <div className="mt-12 grid grid-cols-3 gap-4 text-center">
            {[
              { icon: '🛡️', label: 'Secure Payment' },
              { icon: '✅', label: '100% Authentic' },
              { icon: '🚚', label: 'Fast Delivery' },
            ].map((badge, index) => (
              <div key={index} className="text-gray-600">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <p className="text-sm font-medium">{badge.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
