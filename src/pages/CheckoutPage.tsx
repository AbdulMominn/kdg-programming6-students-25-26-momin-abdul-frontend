// import { useForm } from "react-hook-form";
// import OrderSummaryCard from "../components/OrderSummeryCard.tsx";
// import { useBasket } from "../hooks/useBasket";
// import CustomerInfoForm from "../components/CustomerInfoForm.tsx";
// import styles from "../styles/checkout-page.module.css";
//
// type CheckoutFormData = {
//     fullName: string;
//     phone: string;
//     street: string;
//     houseNumber: string;
//     postalCode: string;
//     city: string;
//     country: string;
//     latitude?: number;
//     longitude?: number;
// };
//
// export default function CheckoutPage() {
//     const basket = useBasket();
//
//     const { register, handleSubmit, setValue, formState: { errors } } = useForm<CheckoutFormData>();
//
//     const onSubmit = (data: CheckoutFormData) => {
//         const orderPayload = {
//             customer: data,
//             restaurantId: basket.activeRestaurantId,
//             items: basket.items,
//             total: basket.total,
//         };
//
//         console.log("ORDER PAYLOAD:", orderPayload);
//
//         // POST /orders → receive orderId → redirect to payment
//     };
//
//     return (
//         <div className={styles.container}>
//             {/* LEFT SIDE: Customer Info */}
//             <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
//                 <h1>Checkout</h1>
//                 <CustomerInfoForm register={register} errors={errors} setValue={setValue} />
//
//                 <button
//                     type="submit"
//                     disabled={basket.isEmpty}
//                     className={styles.submitBtn}
//                 >
//                     Proceed to Payment (€{basket.total.toFixed(2)})
//                 </button>
//             </form>
//
//             {/* RIGHT SIDE: Order Summary */}
//             <div className={styles.summary}>
//                 <OrderSummaryCard items={basket.items} total={basket.total} />
//             </div>
//         </div>
//     );
// }

import { useForm } from "react-hook-form";
import OrderSummaryCard from "../components/OrderSummeryCard.tsx";
import { useBasket } from "../hooks/useBasket";
import CustomerInfoForm from "../components/CustomerInfoForm.tsx";
import styles from "../styles/checkout-page.module.css";
import { usePlaceOrder } from "../hooks/usePlaceOrder";
import type { PlaceOrderRequest } from "../model/requests";

type CheckoutFormData = {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    houseNumber: string;
    postalCode: string;
    city: string;
    country: string;
    latitude?: number;
    longitude?: number;
};

export default function CheckoutPage() {
    const basket = useBasket();
    const { handlePlaceOrder, loading, error } = usePlaceOrder();

    const { register, handleSubmit, setValue, formState: { errors } } = useForm<CheckoutFormData>();

    const onSubmit = async (data: CheckoutFormData) => {
        if (!basket.activeRestaurantId || basket.items.length === 0) return;

        const payload: PlaceOrderRequest = {
            restaurantId: basket.activeRestaurantId,
            customerName: data.fullName,
            customerEmail: data.email,
            deliveryStreet: data.street,
            deliveryNumber: data.houseNumber,
            deliveryPostalCode: data.postalCode,
            deliveryCity: data.city,
            deliveryCountry: data.country,
            deliveryLatitude: data.latitude ?? 0,
            deliveryLongitude: data.longitude ?? 0,
            items: basket.items.map(item => ({
                dishId: item.dishId,
                quantity: item.quantity
            })),
        };

        const session = await handlePlaceOrder(payload);

        if (session) {
            // Redirect to Stripe checkout
            window.location.href = session.checkoutUrl;
        }
    };

    return (
        <div className={styles.container}>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <h1>Checkout</h1>
                <CustomerInfoForm register={register} errors={errors} setValue={setValue} />

                {error && <div className={styles.error}>{error}</div>}

                <button
                    type="submit"
                    disabled={basket.isEmpty || loading}
                    className={styles.submitBtn}
                >
                    {loading ? "Processing..." : `Proceed to Payment (€${basket.total.toFixed(2)})`}
                </button>
            </form>

            <div className={styles.summary}>
                <OrderSummaryCard items={basket.items} total={basket.total} />
            </div>
        </div>
    );
}

