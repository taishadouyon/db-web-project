"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // HTML elements
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchStatus = document.getElementById("search-status");

  // form submission
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = new searchQuery(searchInput.value.trim());
    searchStatus.textContent = `Searching for: ${query.searchWord}`;
  });
});
