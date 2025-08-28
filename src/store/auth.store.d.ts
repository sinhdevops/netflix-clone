interface IAuthStore {
    user: {
        username: string;
        email: string;
    };
    error: null;
    message: string | null;
    fetchingUser: boolean;
    actions: {
        signup: (user: {
            username: string;
            email: string;
            password: string;
        }) => void;
        login: (user: {
            username: string;
            email: string;
        }, message: string) => void;
        fetchUser: () => Promise<void>;
        logout: () => Promise<{
            message: string;
        }>;
    };
}
export declare const useAuthStore: import("zustand").UseBoundStore<import("zustand").StoreApi<IAuthStore>>;
/**
 * Export các state của auth store
 * @returns - boolean
 */
export declare const useGetUser: () => {
    username: string;
    email: string;
};
/**
 * Export actions
 */
export declare const useAuthStoreActions: () => {
    signup: (user: {
        username: string;
        email: string;
        password: string;
    }) => void;
    login: (user: {
        username: string;
        email: string;
    }, message: string) => void;
    fetchUser: () => Promise<void>;
    logout: () => Promise<{
        message: string;
    }>;
};
export {};
