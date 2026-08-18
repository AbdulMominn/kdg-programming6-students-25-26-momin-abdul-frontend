import axiosClient from "./axiosClient";
import type { Order, PaymentSessionResponse } from "../model/models.ts";
import type { PlaceOrderRequest } from "../model/requests";

// ======================
// Customer Orders
// ======================

export async function placeOrder(data: PlaceOrderRequest): Promise<PaymentSessionResponse> {
    const res = await axiosClient.post<PaymentSessionResponse>("api/orders", data);
    return res.data;
}

export async function getOrder(orderId: string): Promise<Order> {
    const res = await axiosClient.get<Order>(`api/orders/${orderId}`);
    return res.data;
}

// ======================
// Restaurant Owner Orders
// ======================

export async function getPendingOrders(restaurantId: string): Promise<Order[]> {
    const res = await axiosClient.get<Order[]>(`api/restaurants/${restaurantId}/orders/pending`);
    return res.data;
}

export async function getActiveOrders(restaurantId: string): Promise<Order[]> {
    const res = await axiosClient.get<Order[]>(`api/restaurants/${restaurantId}/orders/active`);
    return res.data;
}

export async function acceptOrder(restaurantId: string, orderId: string): Promise<void> {
    await axiosClient.post(`api/restaurants/${restaurantId}/orders/${orderId}/accept`);
}

export async function rejectOrder(restaurantId: string, orderId: string, reason: string): Promise<void> {
    await axiosClient.post(`api/restaurants/${restaurantId}/orders/${orderId}/reject`, { reason });
}

export async function markReady(restaurantId: string, orderId: string): Promise<void> {
    await axiosClient.post(`api/restaurants/${restaurantId}/orders/${orderId}/mark-ready`);
}
