// api/bookService.js
import axios from 'axios';

export async function fetchBooksByCategory(category) {
  const res = await axios.get(`https://openlibrary.org/search.json?q=${category}`);
  const data = res.data;

  return data.docs.slice(0, 20).map(book => ({
    title: book.title || "No title",
    key: book.key, // es: "/works/OL45883W"
    author: book.author_name ? book.author_name[0] : "Unknown",
    year: book.first_publish_year || "N/A"
  }));
}

export async function fetchBookDetails(key) {
  const res = await fetch(`https://openlibrary.org${key}.json`);
  const data = await res.json();

  let description = "No description available";

  if (typeof data.description === "string") {
    description = data.description;
  } else if (data.description?.value) {
    description = data.description.value;
  }

  return {
    title: data.title || "No title",
    description
  };
}
