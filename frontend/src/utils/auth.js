// Simple client-side auth simulation (no backend).
// Accounts are stored in this browser's localStorage only.

const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

export const getUsers = () => {
    try {
        return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    } catch {
        return [];
    }
};

const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = ({ name, email, password }) => {
    if (!email || !password) {
        return { success: false, message: "Email and password are required" };
    }
    const users = getUsers();
    if (users.some((u) => u.email === email)) {
        return { success: false, message: "An account with this email already exists" };
    }
    users.push({ name, email, password });
    saveUsers(users);
    localStorage.setItem(CURRENT_USER_KEY, email);
    return { success: true, token: email };
};

export const loginUser = ({ email, password }) => {
    const users = getUsers();
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
        return { success: false, message: "Invalid email or password" };
    }
    localStorage.setItem(CURRENT_USER_KEY, email);
    return { success: true, token: email };
};

export const getCurrentUser = () => localStorage.getItem(CURRENT_USER_KEY) || "";

export const logoutUser = () => {
    localStorage.removeItem(CURRENT_USER_KEY);
};
