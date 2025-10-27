import {type PropsWithChildren, useContext, useEffect} from 'react'
import SecurityContext from '../context/SecurityContext.ts'

export function RouteGuard({children}: PropsWithChildren) {
    const {isInitialised, isAuthenticated, loggedInUser,login} = useContext(SecurityContext)

    useEffect(() => {
        if (isInitialised && !isAuthenticated()) {
            login()
        }
    }, [isAuthenticated, login])

    if (!isAuthenticated()) {
        return <div>Authenticating</div>
    }

    const hasOwnerRole = loggedInUser?.roles?.includes("owner");

    if (!hasOwnerRole) {
        return (
            <div style={{ textAlign: "center", marginTop: "4rem" }}>
                <h2>Access Denied</h2>
                <p>You do not have permission to view this page.</p>
            </div>
        );
    }

    return children
}
