import { useState } from 'react';

interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: any[];
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentMethod: string;
  orderDate: Date;
  deliveryAddress: string;
}

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([
    // Sample orders for demonstration
    {
      id: 'ORD001',
      customerName: 'Rajesh Kumar',
      customerPhone: '+91 9876543210',
      items: [
        { name: { en: 'Basmati Rice', te: 'బాస్మతి అన్నం' }, quantity: 2, price: 120 },
        { name: { en: 'Toor Dal', te: 'కంది పప్పు' }, quantity: 1, price: 80 }
      ],
      total: 320,
      status: 'pending',
      paymentMethod: 'PhonePe',
      orderDate: new Date(),
      deliveryAddress: '123 Main Street, Hyderabad, Telangana - 500001'
    },
    {
      id: 'ORD002',
      customerName: 'Priya Sharma',
      customerPhone: '+91 9876543211',
      items: [
        { name: { en: 'Wheat Flour', te: 'గోధుమ పిండి' }, quantity: 1, price: 45 },
        { name: { en: 'Turmeric Powder', te: 'పసుపు పొడి' }, quantity: 1, price: 25 }
      ],
      total: 110,
      status: 'processing',
      paymentMethod: 'GPay',
      orderDate: new Date(Date.now() - 86400000), // Yesterday
      deliveryAddress: '456 Park Avenue, Hyderabad, Telangana - 500002'
    },
    {
      id: 'ORD003',
      customerName: 'Suresh Reddy',
      customerPhone: '+91 9876543212',
      items: [
        { name: { en: 'Onions', te: 'ఉల్లిపాయలు' }, quantity: 3, price: 30 },
        { name: { en: 'Tomatoes', te: 'టమాటాలు' }, quantity: 2, price: 40 }
      ],
      total: 170,
      status: 'completed',
      paymentMethod: 'Cash on Delivery',
      orderDate: new Date(Date.now() - 172800000), // 2 days ago
      deliveryAddress: '789 Garden Road, Hyderabad, Telangana - 500003'
    }
  ]);

  const addOrder = (orderData: any) => {
    const newOrder: Order = {
      id: `ORD${String(orders.length + 1).padStart(3, '0')}`,
      customerName: orderData.customerName || 'Guest Customer',
      customerPhone: orderData.customerPhone || '+91 0000000000',
      items: orderData.items || [],
      total: orderData.total || 0,
      status: 'pending',
      paymentMethod: orderData.paymentMethod || 'Unknown',
      orderDate: new Date(),
      deliveryAddress: orderData.deliveryAddress || 'Address not provided'
    };

    setOrders(prevOrders => [newOrder, ...prevOrders]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  };

  const getOrderById = (orderId: string) => {
    return orders.find(order => order.id === orderId);
  };

  const getOrdersByStatus = (status: Order['status']) => {
    return orders.filter(order => order.status === status);
  };

  const getTotalRevenue = () => {
    return orders
      .filter(order => order.status === 'completed')
      .reduce((total, order) => total + order.total, 0);
  };

  const getOrderStats = () => {
    const total = orders.length;
    const pending = orders.filter(order => order.status === 'pending').length;
    const processing = orders.filter(order => order.status === 'processing').length;
    const completed = orders.filter(order => order.status === 'completed').length;
    const cancelled = orders.filter(order => order.status === 'cancelled').length;

    return { total, pending, processing, completed, cancelled };
  };

  return {
    orders,
    addOrder,
    updateOrderStatus,
    getOrderById,
    getOrdersByStatus,
    getTotalRevenue,
    getOrderStats
  };
};