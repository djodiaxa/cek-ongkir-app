/**
 * Ongkir API Service
 * Using Binderbyte API (free tier)
 */

const API_KEY = 'edb51c830b5cb33ffb8e617418151027f815d36c3a25363412246c1bf15ece4c';
const BASE_URL = 'https://api.binderbyte.com/v1';

export const getProvinces = async () => {
  try {
    const response = await fetch(`${BASE_URL}/list_province?api_key=${API_KEY}`);
    const data = await response.json();
    return data.value || [];
  } catch (error) {
    console.error('Error fetching provinces:', error);
    return [];
  }
};

export const getCities = async (provinceId) => {
  try {
    const response = await fetch(`${BASE_URL}/list_city?api_key=${API_KEY}&province=${provinceId}`);
    const data = await response.json();
    return data.value || [];
  } catch (error) {
    console.error('Error fetching cities:', error);
    return [];
  }
};

export const checkOngkir = async (origin, destination, weight = 1000) => {
  try {
    const couriers = ['jne', 'jnt', 'sicepat', 'anteraja', 'ninja'];
    const results = [];

    for (const courier of couriers) {
      const response = await fetch(`${BASE_URL}/cost`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: API_KEY,
          origin: origin,
          destination: destination,
          weight: weight,
          courier: courier,
        }),
      });

      const data = await response.json();
      
      if (data.status === 200 && data.value) {
        results.push({
          courier: courier.toUpperCase(),
          services: data.value.map(service => ({
            name: service.service,
            cost: service.cost,
            etd: service.etd,
          })),
        });
      }
    }

    return results;
  } catch (error) {
    console.error('Error checking ongkir:', error);
    return [];
  }
};
