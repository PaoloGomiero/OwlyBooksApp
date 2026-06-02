import axios from 'axios';

export async function fetchBooksByCategory(category) {
  const url = `https://openlibrary.org/subjects/${category}.json`;
  const response = await axios.get(url);
  return response.data.works;
}

export async function fetchBookDetails(workKey) {
  const url = `https://openlibrary.org${workKey}.json`;
  const response = await axios.get(url);
  return response.data;
}

