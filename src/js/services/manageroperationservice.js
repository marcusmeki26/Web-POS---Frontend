import { clearLocalStorageManagerInfo } from '../utilities';
import api from './api';
const reportGenerationApi = import.meta.env.VITE_REPORT_GENERATION_API

export const managerOperationService = {
  generateXReport: async() => {
    const managerAccessToken = localStorage.getItem("manager-accessToken");

    if(managerAccessToken != "" || managerAccessToken != null){
      const response = await api.get(`${reportGenerationApi}/x-report`, 
        {
          headers:{
            Authorization: `Bearer ${managerAccessToken}`
          },
          skipAuth: true
        }
      );
      clearLocalStorageManagerInfo();
      return response;
    }

    alert("No manager login. Please login a manager first.");
  }
}