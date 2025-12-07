export default function AuthGuard() {
    const isAuthenticated = false; // Replace with real authentication check
    if (!isAuthenticated) {
        return <h2>Access Denied. Please log in to view this page.</h2>;
    }
}