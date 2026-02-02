import axios from 'axios'
import type {SecuredMessage} from "../model/secured-message.ts"

const BACKEND_URL: string = import.meta.env.VITE_BACKEND_URL

export async function getSecuredMessage() {
    const {data} = await axios.get<SecuredMessage>(`${BACKEND_URL}/secured/message`)
    return data
}

export async function getAllRestaurants() {
    const res = await axios.get(`${BACKEND_URL}/restaurants`);
    return res.data;
}

export async function getOwnerRestaurant() {
    const res = await axios.get(`${BACKEND_URL}/owner/restaurant`);
    return res.data;
}

export async function createRestaurant(data: any) {
    const res = await axios.post(`${BACKEND_URL}/owner/restaurant/create-restaurant`, data);
    return res.data;
}

export async function getRestaurantDishes(restaurantId: string) {
    const res = await axios.get(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes`);
    return res.data;
}

export async function addDish(restaurantId: string, dish: any) {
    const res = await axios.post(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/create`, dish);
    return res.data;
}

export async function publishDish(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/publish`);
}

export async function unpublishDish(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/unpublish`);
}

export async function markDishOutOfStock(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/out-of-stock`);
}

export async function markDishBackInStock(restaurantId: string, dishId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/back-in-stock`);
}

export async function manuallyOpenRestaurant(restaurantId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/manual-open`);
}

export async function manuallyCloseRestaurant(restaurantId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/manual-close`);
}

export async function resetRestaurantStatus(restaurantId: string) {
    await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/reset-status`);
}


export async function checkRestaurantOpen(restaurantId: string): Promise<boolean> {
    const res = await axios.put<boolean>(`${BACKEND_URL}/owner/restaurant/${restaurantId}/check-open`);
    return res.data;
}

export async function editDish(restaurantId: string, dishId: string, updatedDish: any) {
    const res = await axios.put(`${BACKEND_URL}/owner/restaurant/${restaurantId}/dishes/${dishId}/edit`, updatedDish);
    return res.data;
}

