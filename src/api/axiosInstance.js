import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://6989411ec04d974bc69ebd2e.mockapi.io',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default axiosInstance;
