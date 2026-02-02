import { useForm } from "react-hook-form";
import OrderSummaryCard from "../components/OrderSummeryCard.tsx";
import { useBasket } from "../hooks/useBasket";
import CustomerInfoForm from "../components/CustomerInfoForm.tsx";
import styles from "../styles/checkout-page.module.css";

type CheckoutFormData = {
    fullName: string;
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

    const { register, handleSubmit, setValue, formState: { errors } } = useForm<CheckoutFormData>();

    const onSubmit = (data: CheckoutFormData) => {
        const orderPayload = {
            customer: data,
            restaurantId: basket.activeRestaurantId,
            items: basket.items,
            total: basket.total,
        };

        console.log("ORDER PAYLOAD:", orderPayload);

        // POST /orders → receive orderId → redirect to payment
    };

    return (
        <div className={styles.container}>
            {/* LEFT SIDE: Customer Info */}
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                <h1>Checkout</h1>
                <CustomerInfoForm register={register} errors={errors} setValue={setValue} />

                <button
                    type="submit"
                    disabled={basket.isEmpty}
                    className={styles.submitBtn}
                >
                    Proceed to Payment (€{basket.total.toFixed(2)})
                </button>
            </form>

            {/* RIGHT SIDE: Order Summary */}
            <div className={styles.summary}>
                <OrderSummaryCard items={basket.items} total={basket.total} />
            </div>
        </div>
    );
}
