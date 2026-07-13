import apiClient from './apiClient';

export const getApi = async endpoint => {
  return await apiClient({
    endpoint,
    method: 'GET',
  });
};

export const postApi = async (endpoint, body) => {
  return await apiClient({
    endpoint,
    method: 'POST',
    body,
  });
};

export const putApi = async (endpoint, body) => {
  return await apiClient({
    endpoint,
    method: 'PUT',
    body,
  });
};

export const deleteApi = async endpoint => {
  return await apiClient({
    endpoint,
    method: 'DELETE',
  });
};
