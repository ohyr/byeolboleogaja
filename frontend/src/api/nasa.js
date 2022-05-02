import { nasaApi } from '.';

const API_KEY = 'YOUR_API_KEY';

const getApod = async () => {
  return await nasaApi.get(`/apod?api_key=${API_KEY}`);
};

export { getApod };
