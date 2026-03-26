import axios from 'axios';

const productsApi = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

export async function getProducts() {
  const { data } = await productsApi.get('/products');
  return data;
}

export async function getProductById(id) {
  const { data } = await productsApi.get(`/products/${id}`);
  return data;
}
