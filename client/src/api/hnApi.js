import axios from 'axios';

export const fetchLatestNews = async () => {
  const { data } = await axios.get('/api/news');
  return data;
};

export const fetchItemById = async (id) => {
  const { data } = await axios.get(`/api/item/${id}`);
  return data;
};

// Загружаем массив комментариев параллельно по их ID
export const fetchItemsByIds = async (ids = []) => {
  const validItems = await Promise.all(
    ids.map((id) => fetchItemById(id).catch(() => null))
  );
  return validItems.filter((item) => item && !item.deleted && !item.dead);
};
