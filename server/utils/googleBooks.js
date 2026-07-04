const axios = require('axios');

const fetchBookByISBN = async (isbn) => {
  try {
    const url = `${process.env.GOOGLE_BOOKS_API}${isbn}`;
    const { data } = await axios.get(url);
    if (!data.items || data.items.length === 0) return null;

    const info = data.items[0].volumeInfo;
    return {
      title: info.title || '',
      author: info.authors ? info.authors.join(', ') : '',
      publisher: info.publisher || '',
      category: info.categories ? info.categories[0] : 'General',
      description: info.description || '',
      coverImage: info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail || '',
      publishedDate: info.publishedDate || ''
    };
  } catch {
    return null;
  }
};

module.exports = fetchBookByISBN;
