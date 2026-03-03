import React, { useState } from 'react';
import { ArrowLeft, CreditCard, Smartphone, Building, Wallet, MapPin } from 'lucide-react';
import { translations } from '../data/translations';

interface CartItem {
  id: string;
  name: { en: string; te: string };
  brand: string;
  price: number;
  quantity: number;
  unit: string;
}

interface CheckoutProps {
  cartItems: CartItem[];
  total: number;
  onBack: () => void;
  onOrderComplete?: (orderData: any) => void;
  language: 'en' | 'te';
}

const Checkout: React.FC<CheckoutProps> = ({ cartItems, total, onBack, onOrderComplete, language }) => {
  const [selectedPayment, setSelectedPayment] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState({
    fullName: '',
    phone: '',
    address: '',
    pincode: '',
    city: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const t = translations[language];

  const paymentMethods = [
    { id: 'phonepe', name: 'PhonePe', icon: Smartphone, color: 'bg-purple-600' },
    { id: 'gpay', name: 'Google Pay', icon: Smartphone, color: 'bg-blue-600' },
    { id: 'paytm', name: 'Paytm', icon: Wallet, color: 'bg-blue-500' },
    { id: 'debit', name: t.debitCard, icon: CreditCard, color: 'bg-green-600' },
    { id: 'credit', name: t.creditCard, icon: CreditCard, color: 'bg-orange-600' },
    { id: 'netbanking', name: t.netBanking, icon: Building, color: 'bg-indigo-600' },
    { id: 'cod', name: t.cashOnDelivery, icon: Wallet, color: 'bg-gray-700' }
  ];

  const handleAddressChange = (field: string, value: string) => {
    setDeliveryAddress(prev => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = async () => {
    if (!selectedPayment) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create order data
    const orderData = {
      customerName: deliveryAddress.fullName,
      customerPhone: deliveryAddress.phone,
      items: cartItems,
      total: total,
      paymentMethod: paymentMethods.find(method => method.id === selectedPayment)?.name || selectedPayment,
      deliveryAddress: `${deliveryAddress.address}, ${deliveryAddress.city}, ${deliveryAddress.pincode}`
    };

    // Call the order completion callback
    if (onOrderComplete) {
      onOrderComplete(orderData);
    }
    
    setIsProcessing(false);
    setOrderPlaced(true);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{t.orderPlaced}</h2>
          <p className="text-gray-600 mb-6">{t.orderConfirmation}</p>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600">{t.orderNumber}: #ORD{Date.now()}</p>
            <p className="text-sm text-gray-600">{t.estimatedDelivery}: 2-3 {t.hours}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800">{t.checkout}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Address */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="w-5 h-5 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-800">{t.deliveryAddress}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.fullName}
                </label>
                <input
                  type="text"
                  value={deliveryAddress.fullName}
                  onChange={(e) => handleAddressChange('fullName', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.phoneNumber}
                </label>
                <input
                  type="tel"
                  value={deliveryAddress.phone}
                  onChange={(e) => handleAddressChange('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.address}
                </label>
                <textarea
                  value={deliveryAddress.address}
                  onChange={(e) => handleAddressChange('address', e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.pincode}
                </label>
                <input
                  type="text"
                  value={deliveryAddress.pincode}
                  onChange={(e) => handleAddressChange('pincode', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t.city}
                </label>
                <input
                  type="text"
                  value={deliveryAddress.city}
                  onChange={(e) => handleAddressChange('city', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t.paymentMethod}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {paymentMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPayment(method.id)}
                    className={`p-4 border-2 rounded-lg transition-all duration-200 flex items-center space-x-3 ${
                      selectedPayment === method.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-10 h-10 ${method.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-medium text-gray-800">{method.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">{t.orderSummary}</h2>
            
            {/* Order Items */}
            <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-sm">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-800 truncate">
                      {item.name[language]}
                    </p>
                    <p className="text-gray-600">
                      {item.quantity} × ₹{item.price}
                    </p>
                  </div>
                  <span className="font-medium text-gray-800 ml-2">
                    ₹{(item.quantity * item.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t.subtotal}</span>
                <span className="font-medium">₹{(total - (total > 500 ? 0 : 40)).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t.deliveryFee}</span>
                <span className="font-medium">
                  {total > 500 ? t.free : '₹40.00'}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                <span className="text-lg font-bold text-gray-800">{t.total}</span>
                <span className="text-xl font-bold text-blue-600">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={!selectedPayment || isProcessing}
              className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 disabled:cursor-not-allowed"
            >
              {isProcessing ? t.processing : t.placeOrder}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;