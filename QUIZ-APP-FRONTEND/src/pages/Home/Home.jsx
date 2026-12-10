import { Navbar, QuizCard } from "../../component/index";
import { Fragment, useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";

export const Home = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]); // Empty array = "All" selected
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/categories");
        setCategories(data);
      } catch (err) {
        console.log(err);
      }
    })();
  }, []);

  // Extract unique category names + "All"
  const filterOptions = [
    "All",
    ...new Set(categories.map((item) => item.category || item.title)),
  ];

  // Toggle category selection (supports multiple categories)
  const handleCategoryToggle = (catName) => {
    if (catName === "All") {
      setSelectedCategories([]);
      return;
    }

    setSelectedCategories((prev) =>
      prev.includes(catName)
        ? prev.filter((item) => item !== catName) // Unselect if already selected
        : [...prev, catName] // Add to selected list
    );
  };

  // Filter by selected categories (if any) AND search input
  const filteredCategories = categories.filter((item) => {
    const categoryName = item.category || item.title || "";
    const title = item.title || "";
    const description = item.description || "";

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(categoryName);

    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      categoryName.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <Fragment>
      <Navbar route="home" />

      <div className="home-wrapper">
        {/* Search & Multi-Select Filter Controls */}
        <div className="filter-section">
          <div className="search-box">
            <input
              type="text"
              className="search-input"
              placeholder="Search quizzes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="radio-group">
            {filterOptions.map((catName) => {
              const isSelected =
                catName === "All"
                  ? selectedCategories.length === 0
                  : selectedCategories.includes(catName);

              return (
                <label
                  key={catName}
                  className={`radio-pill ${isSelected ? "active" : ""}`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleCategoryToggle(catName)}
                  />
                  <span>{catName}</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Evenly Aligned Quiz Cards Grid */}
        <main className="quiz-grid">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <QuizCard
                key={category._id || category.id}
                quizCategory={category}
              />
            ))
          ) : (
            <p className="no-results-text">
              No quizzes found matching your filter.
            </p>
          )}
        </main>
      </div>
    </Fragment>
  );
};
