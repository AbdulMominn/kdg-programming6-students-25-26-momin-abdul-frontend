// src/services/customerApi.ts
import axios from "axios";


const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL;

// Get all restaurants (public)
export async function getAllRestaurants() {
    const res = await axios.get(`${BACKEND_URL}/restaurants`);
    return res.data;
}

// Get a single restaurant by id (public)
export async function getRestaurantById(restaurantId: string) {
    const res = await axios.get(`${BACKEND_URL}/restaurants/${restaurantId}`);
    return res.data;
}

// Get all dishes for a restaurant (public)
export async function getRestaurantDishes(restaurantId: string) {
    const res = await axios.get(`${BACKEND_URL}/restaurants/${restaurantId}/dishes`);
    return res.data;
}

// Check if a restaurant is open (public)
export async function checkCustomerRestaurantOpenStatus(restaurantId: string): Promise<boolean> {
    const res = await axios.get(`${BACKEND_URL}/restaurants/${restaurantId}/check-open`);
    return res.data;
}

export async function getDeliveryEstimate(restaurantId: string, latitude: number, longitude: number) {
  const res = await axios.get(`${BACKEND_URL}/restaurants/${restaurantId}/delivery-estimate`, {
    params: { latitude, longitude }
  });
  return res.data;
}



