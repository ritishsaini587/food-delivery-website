// Simple client-side order storage (no backend).
// Note: because the admin panel and the customer site are separate apps
// with no server between them, orders placed on the customer site will
// not automatically appear here.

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

export const updateOrderStatus = (orderId, status) => {
    const orders = getOrders().map((order) =>
        order._id === orderId ? { ...order, status } : order
    );
    saveOrders(orders);
    return orders;
};
