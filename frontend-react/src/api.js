
export const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiRequest(endpoint, user, options = {}) {
    if (!user) {
        throw new Error("Please log in first");
    }

    const token = await user.getIdToken();

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
}
