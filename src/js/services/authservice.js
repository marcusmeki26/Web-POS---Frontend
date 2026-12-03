import api from './api';
const loginApi = import.meta.env.VITE_LOGIN_API;
const refreshApi = import.meta.env.VITE_REFRESH_API;
const authApi = import.meta.env.VITE_AUTH_API;
let accessToken = null;

export const authService = {
  login: async (creds) => { // Returns -> 
    const response = await api.post(loginApi, creds);
    setAccessToken(response.data.accessToken);
    localStorage.setItem("refresh_token", response.data.refreshToken);
    localStorage.setItem("user-id", response.data.user.id);
    localStorage.setItem("user-username", response.data.user.username);
    return response;
  },
  managerLogin: async (creds) => {
    const response = await api.post(`${authApi}/manager-login`, creds);
    if(response.status === 200){
      const subject = getSubject(response.data.accessToken);
      const userId = getUserId(response.data.accessToken);
      localStorage.setItem("manager-name", subject);
      localStorage.setItem("manager-userId", userId);
      localStorage.setItem("manager-accessToken", response.data.accessToken);
    }

    return response;
  },
  refresh: async() => {
    const refreshToken = localStorage.getItem("refresh_token");
    const token = {
      refreshToken: refreshToken
    }
    const response = await api.post(refreshApi, token);
    setAccessToken(response.data.accessToken)
    localStorage.setItem("refresh_token", response.data.refreshToken);
    return response;
  }
}

export function setAccessToken(pAccessToken){
  accessToken = pAccessToken;
}

export function getAccessToken(){
  return accessToken;
}

export function getRole(){
  const base64Url  = accessToken.split('.')[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
  const role = JSON.parse(jsonPayload).role;
  return role;
}

function getSubject(token){
  const base64Url  = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
  const subject = JSON.parse(jsonPayload).sub;
  return subject;
}

function getUserId(token){
  const base64Url  = token.split('.')[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
  const userId = JSON.parse(jsonPayload).userId;
  return userId;
}