// Order model returned by backend endpoints

export type OrderState =
    | 'PENDING_DECISION'
    | 'ACCEPTED'
    | 'REJECTED'
    | 'READY_FOR_PICKUP'
    | 'PICKED_UP'
    | 'DELIVERED'
    | 'CANCELLED';

export interface Order {
    orderId: string;
    restaurantId: string;
    customer: Customer;
    deliveryAddress: DeliveryAddress;
    items: OrderItem[];
    totalAmount: number;
    state: OrderState;
    rejectionReason?: string | null;
    placedAt: string;
    decisionDeadline?: string | null;
    acceptedAt?: string | null;
    readyAt?: string | null;
    pickedUpAt?: string | null;
    deliveredAt?: string | null;
    currentCourierLocation?: Coordinates | null;
}

export interface Customer {
    name: string;
    email: string;
}

export interface DeliveryAddress {
    street: string;
    number: string;
    postalCode: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
}

export interface OrderItem {
    dishId: string;
    dishName: string;
    priceAtOrder: number;
    quantity: number;
    totalPrice: number;
}

export interface Coordinates {
    latitude: number;
    longitude: number;
}

export interface PaymentSessionResponse {
    orderId: string;
    sessionId: string;
    checkoutUrl: string;
}


// Add these types to your models file
export interface Address {
    street: string;
    city: string;
    postalCode: string;
    country: string;
}

export interface OpeningHours {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
}

export interface Restaurant {
    id: string;
    name: string;
    email: string;
    address: Address;
    pictureUrl: string[];
    cuisineType: string;
    preparation_time: number;
    openingHours: OpeningHours;
    priceRange?:string;
    // Add other fields as needed
}

export interface DeliveryEstimate {
  deliveryTimeMinutes: number;
  preparationTimeMinutes: number;
  busynessFactor: number;
  totalEstimatedMinutes: number;
}

// Price Evolution types
export type PriceCategory = 'CHEAP' | 'REGULAR' | 'EXPENSIVE' | 'PREMIUM';

export interface PriceEvolutionPoint {
  recordedAt: string;
  averageMenuPrice: number;
  priceRange: PriceCategory;
  priceRangeSymbol: string;
}