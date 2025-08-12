import { authHeader } from "../_helpers";
import { CONST } from '../_config';

export const customerService = {
  createCustomer
};

function createCustomer(data) {
  const headers = new Headers({
    'Content-Type': 'application/json',
    'Authorization': authHeader().Authorization
  });

  const requestOptions = {
    method: "POST",
    headers: headers,
    body: JSON.stringify(data)
  };

  return fetch(CONST.BACKEND_URL + '/customer/create', requestOptions)
    .then(handleResponse)
    .then(data => {
      return { createCustomer: data.data };
    });
}

// Optional: define this if not already
function handleResponse(response) {
  if (!response.ok) {
    return response.text().then(text => {
      const error = text || response.statusText;
      return Promise.reject(error);
    });
  }
  return response.json();
}
