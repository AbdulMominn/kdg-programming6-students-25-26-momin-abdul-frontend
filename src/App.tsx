import './App.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import SecurityContextProvider from "./context/SecurityContextProvider.tsx"
import {RouteGuard} from "./components/RouteGuard.tsx"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import PublicPage from "./pages/publicPage.tsx";
import CustomerPage from "./pages/customerPage";
import OwnerRestaurant from "./pages/OwnerRestaurant.tsx";
import RestaurantDetail from "./pages/RestaurantDetail";
import AddDishForm from "./pages/AddDishForm";
import EditDish from "./components/EditDish.tsx";
import CustomerRestaurantDetail from "./pages/CustomerRestaurantDetail.tsx";
import CheckoutPage from "./pages/CheckoutPage.tsx";
import OrderTrackingPage from "./pages/OrderTrackingPage.tsx";
import PendingOrdersPage from "./pages/PendingOrdersPage.tsx";
import ActiveOrdersPage from "./pages/ActiveOrdersPage.tsx";

const queryClient = new QueryClient()

function App() {

    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/publicpage" element={<PublicPage/>}/>
                        <Route path="/customer" element={<CustomerPage />} />
                        <Route path="/owner/restaurant" element={<RouteGuard> <OwnerRestaurant /></RouteGuard>} />
                        <Route path="/" element={<Navigate to="/publicpage"/>}/>
                        <Route path="/owner/restaurant/:id" element={<RestaurantDetail />} />
                        <Route path="/owner/orders/pending" element={<PendingOrdersPage />} />
                        <Route path="/owner/orders/active" element={<ActiveOrdersPage />} />
                        <Route path="/owner/restaurant/:id/add-dish" element={<AddDishForm />} />
                        <Route path="/owner/restaurant/:id/edit-dish/:dishId" element={<EditDish />} />
                        <Route path="/customer/restaurant/:id" element={<CustomerRestaurantDetail />} />
                        <Route path="/customer/ordertracking/:orderId" element={<OrderTrackingPage />} />
                        <Route path="/customer/checkout" element={<CheckoutPage />} />


                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
