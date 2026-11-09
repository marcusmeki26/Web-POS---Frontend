import api from "./api"
const INVENTORY_API = import.meta.env.VITE_INVENTORY_API;

export const inventoryService = {
  getInventorySummary: async (page, size, sortBy) => {
    return await api.get(INVENTORY_API, {
      params: {
        page: page,
        size: size,
        sort: sortBy
      }
    });
  }
}