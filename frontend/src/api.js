import axios from 'axios';

export default axios.create({
  baseURL: process.env.prod.REACT_APP_API
});
