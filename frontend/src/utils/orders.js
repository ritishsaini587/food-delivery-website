// Simple client-side order storage (no backend).
// Orders placed here are stored in this browser's localStorage only.

const ORDERS_KEY = "orders";

export const getOrders = () => {
    try {
        return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
    } catch {
        return [];
    }
};

const saveOrders = (orders) => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

export const addOrder = (order) => {
    const orders = getOrders();
    orders.push(order);
    saveOrders(orders);
    return order;
};

export const getOrdersForUser = (userEmail) => {
    return getOrders().filter((order) => order.userEmail === userEmail);
};
