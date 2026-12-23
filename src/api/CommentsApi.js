  import axios from 'axios';
  const getApi = 'https://jsonplaceholder.typicode.com';
  const api = axios.create({
    baseURL: getApi,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  export const getComment = async () => {
    const { data } = await api.get('/comments');
    return data;
  };
