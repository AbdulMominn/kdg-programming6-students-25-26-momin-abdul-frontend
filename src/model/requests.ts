// Request sent when placing an order
import type {Address, OpeningHours} from "./models.ts";

export interface PlaceOrderRequest {
    restaurantId: string;
    customerName: string;
    customerEmail: string;
    deliveryStreet: string;
    deliveryNumber: string;
    deliveryPostalCode: string;
    deliveryCity: string;
    deliveryCountry: string;
    deliveryLatitude: number;
    deliveryLongitude: number;
    items: PlaceOrderItemRequest[];
}

export interface PlaceOrderItemRequest {
    dishId: string;
    quantity: number;
}

// Request sent when rejecting an order
export interface RejectOrderRequest {
    reason: string;
}

export interface CreateRestaurantRequest {
    name: string;
    email: string;
    address: Address;
    pictureUrl: string[];
    cuisineType: string;
    preparation_time: number;
    openingHours: OpeningHours;
}