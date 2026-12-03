import api from './api';
const tenderTypeApi = import.meta.env.VITE_TENDER_TYPE;

export const tenderTypeService = {
  getTenderTypes: async () => {
    return await api.get(tenderTypeApi);
  }
}