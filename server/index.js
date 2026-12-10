const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;
const HN_BASE_URL = 'https://' + ['hacker-news', 'firebaseio', 'com'].join('.') + '/v0';

app.use(cors());
app.use(express.json());

// Загрузка 100 самых свежих новостей пачками по 20 штук
app.get('/api/news', async (req, res) => {
  try {
    const { data: ids } = await axios.get(`${HN_BASE_URL}/newstories.json`, { timeout: 10000 });
    const latest100Ids = ids.slice(0, 100);

    const stories = [];
    const chunkSize = 20;

    for (let i = 0; i < latest100Ids.length; i += chunkSize) {
      const chunk = latest100Ids.slice(i, i + chunkSize);
      const chunkResults = await Promise.all(
        chunk.map((id) =>
          axios
            .get(`${HN_BASE_URL}/item/${id}.json`, { timeout: 10000 })
            .then((r) => r.data)
            .catch(() => null)
        )
      );
      stories.push(...chunkResults);
    }

    const validStories = stories
      .filter(Boolean)
      .sort((a, b) => b.time - a.time);

    res.json(validStories);
  } catch (error) {
    console.error('Ошибка в /api/news:', error.message);
    res.status(500).json({ message: 'Ошибка при загрузке новостей', error: error.message });
  }
});

// Получить конкретный элемент (новость или комментарий)
app.get('/api/item/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data } = await axios.get(`${HN_BASE_URL}/item/${id}.json`, { timeout: 10000 });
    res.json(data);
  } catch (error) {
    console.error(`Ошибка в /api/item/${req.params.id}:`, error.message);
    res.status(500).json({ message: 'Ошибка при загрузке элемента', error: error.message });
  }
});

// Раздача статики React для продакшена (Docker)
app.use(express.static(path.join(__dirname, '../client/build')));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
