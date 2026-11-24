import api from "./api";
const storeInformationApi = import.meta.env.VITE_STORE_INFORMATION_API;

export const storeInformationService = {
  getStoreInformation: async () => {
    return api.get(storeInformationApi);
  },
  getTaxPercent: async () => {
    return api.get(`${storeInformationApi}/tax-percent`);
  },
  getCompanyInformation: async () => {
    return api.get(`${storeInformationApi}/company-information`);
  },
  updateStoreInformation: async (updateRequest) => {
    return api.put(storeInformationApi, updateRequest);
  }
}