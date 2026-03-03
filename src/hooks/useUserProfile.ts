import { useState } from 'react';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  dateOfBirth: string;
  favorites: string[];
  orders: any[];
}

export const useUserProfile = () => {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    dateOfBirth: '',
    favorites: [],
    orders: []
  });

  const updateUserProfile = (profileData: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...profileData }));
  };

  const addToFavorites = (productId: string) => {
    setUserProfile(prev => ({
      ...prev,
      favorites: [...prev.favorites, productId]
    }));
  };

  const removeFromFavorites = (productId: string) => {
    setUserProfile(prev => ({
      ...prev,
      favorites: prev.favorites.filter(id => id !== productId)
    }));
  };

  const addUserOrder = (orderData: any) => {
    setUserProfile(prev => ({
      ...prev,
      orders: [orderData, ...prev.orders]
    }));
  };

  const isFavorite = (productId: string) => {
    return userProfile.favorites.includes(productId);
  };

  return {
    userProfile,
    updateUserProfile,
    addToFavorites,
    removeFromFavorites,
    addUserOrder,
    isFavorite
  };
};