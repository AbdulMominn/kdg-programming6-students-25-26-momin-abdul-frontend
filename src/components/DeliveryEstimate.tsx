import { useDeliveryEstimate } from "../hooks/useDeliveryEstimate";
import styles from "../styles/delivery-estimate.module.css";
import {RiEBike2Fill} from "react-icons/ri";

interface DeliveryEstimateProps {
  restaurantId?: string;
  latitude?: number;
  longitude?: number;
}

export default function DeliveryEstimate({ restaurantId, latitude, longitude }: DeliveryEstimateProps) {
  const { data, isLoading } = useDeliveryEstimate(restaurantId, latitude, longitude);

  if (!latitude || !longitude) {
    return <span className={`${styles.badge} ${styles.muted}`} title="Enable location to see delivery estimate">📍 Location needed</span>;
  }

  if (isLoading) {
    return <span className={`${styles.badge} ${styles.muted}`}>🕒 Calculating...</span>;
  }

  if (!data) {
    return <span className={`${styles.badge} ${styles.muted}`}>Estimate unavailable</span>;
  }

  return (
      <span
          className={`${styles.badge} ${styles.primary}`}
          title={`Prep: ${data.preparationTimeMinutes}min | Delivery: ${data.deliveryTimeMinutes}min | Busyness: ${data.busynessFactor.toFixed(1)}x`}
      >
      <RiEBike2Fill /> ~{data.totalEstimatedMinutes} min
    </span>
  );
}