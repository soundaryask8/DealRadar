import { createContext, useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = async () => {
    const currentUser = auth.currentUser;

    if (!currentUser) {
        setUser(null);
        return;
    }

    await currentUser.reload();

    const refreshedUser = auth.currentUser;

    if (refreshedUser?.emailVerified) {
        setUser(refreshedUser);
    } else {
        setUser(null);
    }
};

const logout = async () => {
    await signOut(auth);
    setUser(null);
};
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {

            try {
                if (firebaseUser) {

                    await firebaseUser.reload();

                    const refreshedUser = auth.currentUser;

                    if (refreshedUser.emailVerified) {
                        setUser(refreshedUser);
                    } else {
                        setUser(null);
                    }

                } else {
                    setUser(null);
                }

            } catch (error) {
                console.error("Authentication check failed:", error);
                setUser(null);

            } finally {
                setLoading(false);
            }

        });

        return () => unsubscribe();

    }, []);
    return (
        <AuthContext.Provider value={{ user, loading, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}