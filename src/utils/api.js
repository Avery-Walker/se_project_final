import { newsApiBaseUrl, NEWS_API_KEY, MOCK_ARTICLES } from "./constants";

/**
 * Searches for articles using the News API
 * @param {string} query - The search query
 * @param {boolean} useMockData - Use mock data instead of real API (for development)
 * @returns {Promise<Array>} - Array of articles
 */
export const searchArticles = async (query, useMockData = true) => {
  // Use mock data for development
  if (useMockData) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const filtered = MOCK_ARTICLES.filter(
          (article) =>
            article.title.toLowerCase().includes(query.toLowerCase()) ||
            article.description.toLowerCase().includes(query.toLowerCase())
        );
        resolve(filtered);
      }, 800); // Simulate network delay
    });
  }

  // Real API call
  try {
    const from = new Date();
    from.setDate(from.getDate() - 7); // 7 days ago

    const fromDate = from.toISOString().split("T")[0];
    const toDate = new Date().toISOString().split("T")[0];

    const url = `${newsApiBaseUrl}?q=${encodeURIComponent(
      query
    )}&from=${fromDate}&to=${toDate}&pageSize=100&apiKey=${NEWS_API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    const data = await response.json();

    if (data.status !== "ok") {
      throw new Error(data.message || "Failed to fetch articles");
    }

    return data.articles || [];
  } catch (error) {
    console.error("Error fetching articles:", error);
    throw error;
  }
};

/**
 * Stub for user authentication
 * @param {string} email
 * @param {string} password
 * @returns {Promise<Object>} - User data with token
 */
export const loginUser = async (email, password) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: "mock-jwt-token",
        user: { email, id: "user-123" },
      });
    }, 600);
  });
};

/**
 * Stub for user registration
 * @param {string} email
 * @param {string} password
 * @param {string} name
 * @returns {Promise<Object>} - User data with token
 */
export const registerUser = async (email, password, name) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: "mock-jwt-token",
        user: { email, name, id: "user-123" },
      });
    }, 600);
  });
};

/**
 * Stub for saving an article
 * @param {Object} article
 * @returns {Promise<Object>} - Saved article
 */
export const saveArticle = async (article) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        ...article,
        savedAt: new Date().toISOString(),
      });
    }, 300);
  });
};

/**
 * Stub for deleting a saved article
 * @param {string} articleUrl
 * @returns {Promise<boolean>} - Success status
 */
export const deleteArticle = async (articleUrl) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, 300);
  });
};

/**
 * Stub for getting saved articles
 * @returns {Promise<Array>} - Array of saved articles
 */
export const getSavedArticles = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([]);
    }, 400);
  });
};
