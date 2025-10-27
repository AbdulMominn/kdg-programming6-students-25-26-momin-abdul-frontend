import './App.css'
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import SecurityContextProvider from "./context/SecurityContextProvider.tsx"
import {RouteGuard} from "./components/RouteGuard.tsx"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import PublicPage from "./pages/publicPage.tsx";
import CustomerPage from "./pages/customerPage";
import OwnerRestaurant from "./pages/OwnerRestaurant.tsx";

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
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App
