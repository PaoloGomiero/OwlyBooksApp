import axios from "axios";

const BASE_URL = "https://openlibrary.org";

export async function fetchBooksByCategory(category) {
  const url = `${BASE_URL}/subjects/${category}.json?limit=20`;

  const response = await axios.get(url);
  const works = response.data.works || [];

  return works.map(work => ({
    key: work.key,
    title: work.title,
    // autore per la lista (se disponibile)
    author: work.authors ? work.authors.map(a => a.name).join(", ") : "Unknown author",
    year: work.first_publish_year || work.first_publish_date || "N/A"
  }));
}

export async function getBookDetails(workKey) {
  const url = `${BASE_URL}${workKey}.json`;
  const response = await axios.get(url);
  const data = response.data;

  // 1) Recupero ID autori
  const authorKeys = data.authors ? data.authors.map(a => a.author.key) : [];

  // 2) Recupero i nomi degli autori
  let authorNames = "Unknown author";

  if (authorKeys.length > 0) {
    const authorRequests = authorKeys.map(key =>
      axios.get(`${BASE_URL}${key}.json`)
    );

    const authorResponses = await Promise.all(authorRequests);

    authorNames = authorResponses
      .map(r => r.data.name)
      .filter(Boolean)
      .join(", ");
  }

  return {
    title: data.title,
    author: authorNames,
    year: data.first_publish_year || data.first_publish_date || "N/A",
    description:
      typeof data.description === "string"
        ? data.description
        : data.description?.value || "No description available"
  };
}
