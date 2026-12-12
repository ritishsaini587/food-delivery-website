// Simple client-side food catalog storage (no backend).
// Items added here are stored in this browser's localStorage only.
// Note: because the admin panel and the customer site are separate apps
// with no server between them, items added here will not automatically
// appear on the customer site (which ships its own built-in menu).

const FOOD_KEY = "admin_food_list";

export const getFoodList = () => {
    try {
        return JSON.parse(localStorage.getItem(FOOD_KEY)) || [];
    } catch {
        return [];
    }
};

const saveFoodList = (list) => {
    localStorage.setItem(FOOD_KEY, JSON.stringify(list));
};

export const addFoodItem = (item) => {
    const list = getFoodList();
    list.push(item);
    saveFoodList(list);
    return list;
};

export const removeFoodItem = (id) => {
    const list = getFoodList().filter((item) => item._id !== id);
    saveFoodList(list);
    return list;
};
