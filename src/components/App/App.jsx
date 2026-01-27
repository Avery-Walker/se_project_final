import "./App.css";
import { useState } from "react";
import { searchArticles } from "../../utils/api";

import Header from "../Header/Header";
import Main from "../Main/Main";
import Footer from "../Footer/Footer";
import SavedNews from "../SavedNews/SavedNews";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import SuccessMessage from "../SuccessMessage/SuccessMessage";
import { Routes, Route, Navigate } from "react-router-dom";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("loggedIn") === "true",
  );
  const [searchResults, setSearchResults] = useState([]);
  const [savedArticles, setSavedArticles] = useState([]);
  const [searchError, setSearchError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleSearch = async (query) => {
    setIsLoading(true);
    setSearchError("");
    setSearchResults([]);

    try {
      const results = await searchArticles(query);

      if (results.length === 0) {
        setSearchError("Nothing found");
      } else {
        setSearchResults(results);
      }
    } catch (error) {
      setSearchError(
        "Sorry, something went wrong during the request. Please try again later.",
      );
      console.error("Search error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveArticle = (article) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }

    const isSaved = savedArticles.some(
      (saved) =>
        saved.url === article.url && saved.publishedAt === article.publishedAt,
    );

    if (isSaved) {
      setSavedArticles(
        savedArticles.filter(
          (saved) =>
            !(
              saved.url === article.url &&
              saved.publishedAt === article.publishedAt
            ),
        ),
      );
    } else {
      setSavedArticles([...savedArticles, article]);
    }
  };

  return (
    <div className="app">
      <Header
        isLoggedIn={isLoggedIn}
        onLoginClick={() => setShowLoginModal(true)}
        onLogout={() => {
          localStorage.removeItem("loggedIn");
          setIsLoggedIn(false);
        }}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Main
              onSearch={handleSearch}
              searchArticles={searchResults}
              searchError={searchError}
              isLoading={isLoading}
              isLoggedIn={isLoggedIn}
              savedArticles={savedArticles}
              onSaveArticle={handleSaveArticle}
              onOpenLoginModal={() => setShowLoginModal(true)}
            />
          }
        />
        <Route
          path="/saved-news"
          element={
            isLoggedIn ? (
              <SavedNews
                savedArticles={savedArticles}
                isLoggedIn={isLoggedIn}
                onSaveArticle={handleSaveArticle}
              />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />

      {/* Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={() => {
          localStorage.setItem("loggedIn", "true");
          setIsLoggedIn(true);
          setShowLoginModal(false);
        }}
        onSwitchToSignup={() => {
          setShowLoginModal(false);
          setShowSignupModal(true);
        }}
      />

      <RegisterModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        onSignupSuccess={() => {
          setShowSignupModal(false);
          setShowSuccessMessage(true);
        }}
        onSwitchToLogin={() => {
          setShowSignupModal(false);
          setShowLoginModal(true);
        }}
      />

      <SuccessMessage
        isOpen={showSuccessMessage}
        onClose={() => setShowSuccessMessage(false)}
        onSignInClick={() => {
          setShowSuccessMessage(false);
          setShowLoginModal(true);
        }}
      />
    </div>
  );
}

export default App;
