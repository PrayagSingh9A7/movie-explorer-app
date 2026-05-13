import axios from 'axios';
import {API_CONFIG} from '../constants/api';

export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.requestTimeout,
  headers: {
    Accept: 'application/json',
  },
});

