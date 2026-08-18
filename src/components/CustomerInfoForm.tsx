import { useState } from "react";
import style from "../styles/checkout-page.module.css";

interface CustomerInfoFormProps {
    register: any;
    errors: any;
    setValue: (field: string, value: any) => void; // for lat/lon
}

export default function CustomerInfoForm({ register, errors, setValue }: CustomerInfoFormProps) {
    const [locationError, setLocationError] = useState<string | null>(null);
    const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);

    const getLocation = () => {
        if (!navigator.geolocation) {
            setLocationError("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                setCoordinates({ latitude, longitude });
                setValue("latitude", latitude);
                setValue("longitude", longitude);
                setLocationError(null);
            },
            (error) => {
                setLocationError("Unable to get your location");
            }
        );
    };

    return (
        <div className={style.customerForm}>
            <h2 className={style.formTitle}>Customer Information</h2>

            <div className={style.field}>
                <label>Full Name</label>
                <input
                    {...register("fullName", { required: "Full name is required" })}
                    placeholder="John Doe"
                    className={style.input}
                />
                {errors.fullName && <span className={style.error}>{errors.fullName.message}</span>}
            </div>

            <div className={style.field}>
                <label>Email</label>
                <input
                    type="email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Invalid email address"
                        }
                    })}
                    placeholder="john.doe@email.com"
                    className={style.input}
                />
                {errors.email && <span className={style.error}>{errors.email.message}</span>}
            </div>

            <h3 className={style.subTitle}>Delivery Address</h3>

            <div className={style.field}>
                <label>Street</label>
                <input
                    {...register("street", { required: "Street is required" })}
                    placeholder="Main Street"
                    className={style.input}
                />
                {errors.street && <span className={style.error}>{errors.street.message}</span>}
            </div>

            <div className={style.field}>
                <label>House Number</label>
                <input
                    {...register("houseNumber", { required: "House number is required" })}
                    placeholder="12"
                    className={style.input}
                />
                {errors.houseNumber && <span className={style.error}>{errors.houseNumber.message}</span>}
            </div>

            <div className={style.field}>
                <label>Postal Code</label>
                <input
                    {...register("postalCode", { required: "Postal code is required" })}
                    placeholder="1000"
                    className={style.input}
                />
                {errors.postalCode && <span className={style.error}>{errors.postalCode.message}</span>}
            </div>

            <div className={style.field}>
                <label>City</label>
                <input
                    {...register("city", { required: "City is required" })}
                    placeholder="Brussels"
                    className={style.input}
                />
                {errors.city && <span className={style.error}>{errors.city.message}</span>}
            </div>

            <div className={style.field}>
                <label>Country</label>
                <input
                    {...register("country", { required: "Country is required" })}
                    placeholder="Belgium"
                    className={style.input}
                />
                {errors.country && <span className={style.error}>{errors.country.message}</span>}
            </div>

            <button type="button" onClick={getLocation} className={style.geoBtn}>
                Get My Location
            </button>

            {coordinates && (
                <div className={style.success}>
                    Location captured: {coordinates.latitude.toFixed(6)}, {coordinates.longitude.toFixed(6)}
                </div>
            )}
            {locationError && <div className={style.error}>{locationError}</div>}
        </div>
    );
}
