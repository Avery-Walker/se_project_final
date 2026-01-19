// API Configuration
const newsApiBaseUrl =
  import.meta.env.MODE === "production"
    ? "https://nomoreparties.co/news/v2/everything"
    : "https://newsapi.org/v2/everything";

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;

// Mock articles for development/demo
const MOCK_ARTICLES = [
  {
    source: { id: null, name: "TechCrunch" },
    author: "Sarah Chen",
    title: "New AI Breakthrough Transforms Tech Industry",
    description:
      "Researchers announce groundbreaking advances in artificial intelligence that could reshape how we work.",
    url: "https://example.com/article1",
    urlToImage: "https://via.placeholder.com/400x200?text=AI+Breakthrough",
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
  {
    source: { id: null, name: "BBC News" },
    author: "James Smith",
    title: "Global Climate Summit Reaches Historic Agreement",
    description:
      "World leaders come together to address climate change with new commitments and initiatives.",
    url: "https://example.com/article2",
    urlToImage: "https://via.placeholder.com/400x200?text=Climate+Summit",
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
  {
    source: { id: null, name: "The Guardian" },
    author: "Emma Wilson",
    title: "Space Exploration: New Mission to Mars Announced",
    description:
      "Space agencies unveil ambitious plans for the next generation of Mars exploration missions.",
    url: "https://example.com/article3",
    urlToImage: "https://via.placeholder.com/400x200?text=Mars+Mission",
    publishedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
  {
    source: { id: null, name: "Reuters" },
    author: "Michael Brown",
    title: "Tech Giants Invest Billions in Renewable Energy",
    description:
      "Major technology companies announce significant investments in sustainable energy infrastructure.",
    url: "https://example.com/article4",
    urlToImage: "https://via.placeholder.com/400x200?text=Renewable+Energy",
    publishedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
  {
    source: { id: null, name: "CNN" },
    author: "Lisa Anderson",
    title: "Healthcare Innovation Saves Thousands of Lives",
    description:
      "New medical technology demonstrates remarkable success rates in treating previously difficult conditions.",
    url: "https://example.com/article5",
    urlToImage:
      "https://via.placeholder.com/400x200?text=Healthcare+Innovation",
    publishedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
  {
    source: { id: null, name: "The New York Times" },
    author: "David Martinez",
    title:
      "Education Revolution: AI-Powered Learning Systems Transform Schools",
    description:
      "Educational institutions worldwide embrace artificial intelligence to personalize student learning experiences.",
    url: "https://example.com/article6",
    urlToImage: "https://via.placeholder.com/400x200?text=Education+AI",
    publishedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
    content: "Full article content here...",
  },
];

export { newsApiBaseUrl, NEWS_API_KEY, MOCK_ARTICLES };
