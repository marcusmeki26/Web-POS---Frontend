import api from "./api"
const TRANSACTION_SUMMARY_API = import.meta.env.VITE_TRANS_SUMMARY_API;
const TRANSACTION_LINE_API = import.meta.env.VITE_TRANS_LINE_API;
const TRANSACTION_PAYMENT_API = import.meta.env.VITE_TRANS_PAYMENT_API;

export const transactionService = {
  getTransactionSummary: async (page, size, sortBy) => {
    return await api.get(TRANSACTION_SUMMARY_API, {
      params: {
        page: page,
        size: size,
        sort: sortBy
      }
    });
  },
  getTransactionSummaryWithFilters: async (url, page, size, sortBy) => {
    return await api.get(`${TRANSACTION_SUMMARY_API}${url.search}`, {
      params: {
        page: page,
        size: size,
        sort: sortBy
      }
    })
  },
  getTransactionSummaryFields: async () =>{
    return await api.get(`${TRANSACTION_SUMMARY_API}/fields`);
  }
}