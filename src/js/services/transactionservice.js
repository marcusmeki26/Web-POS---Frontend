import api from "./api"
const TRANSACTION_SUMMARY_API = import.meta.env.VITE_TRANS_SUMMARY_API;
const TRANSACTION_LINE_API = import.meta.env.VITE_TRANS_LINE_API;
const TRANSACTION_PAYMENT_API = import.meta.env.VITE_TRANS_PAYMENT_API;

export const transactionSummaryService = {
  getTransactionSummary: async (page, size, sortBy) => {
    return await api.get(TRANSACTION_SUMMARY_API, {
      params: {
        page: page,
        size: size,
        sort: sortBy
      }
    });
  },
  getTransactionSummaryWithFilters: async (page, size, sortBy, filters) => {
    return await api.post(`${TRANSACTION_SUMMARY_API}/search`, 
      { 
        filters
      }, 
      {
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

export const transactionLineService = {
  getTransactionLine: async (page, size, sortBy) => {
    return api.get(TRANSACTION_LINE_API, 
      {
        params: {
          page: page,
          size: size,
          sort: sortBy
        }
      }
    );
  },
  getTransactionLineFields: async () => {
    return api.get(`${TRANSACTION_LINE_API}/fields`);
  },
  getTransactionLineWithFilters: async (page, size, sortBy, filters) => {
    return await api.post(`${TRANSACTION_LINE_API}/search`, 
      {
        filters
      },
      {
        params: {
          page: page,
          size: size,
          sort: sortBy
        }
      }
    );
  }
}

export const transactionPaymentService = {
  getTransactionPayment: async (page, size, sortBy) => {
    return api.get(TRANSACTION_PAYMENT_API, {
      params: {
        page: page,
        size: size,
        sort: sortBy
      }
    });
  },
  getTransactionPaymentFields: async () => {
    return api.get(`${TRANSACTION_PAYMENT_API}/fields`);
  },
  getTransactionPaymentWithFilters: async (page, size, sortBy, filters) => {
    return await api.post(`${TRANSACTION_PAYMENT_API}/search`, 
      {
        filters
      },
      {
        params: {
          page: page,
          size: size,
          sort: sortBy
        }
      }
    )
  }
}