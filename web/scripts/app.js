"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // HTML elements
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const searchStatus = document.getElementById("search-status");
  const currentTime = document.getElementById("current-time");

  // current time display
  function clock() {
    const current = new Date();
    currentTime.textContent = current.toLocaleTimeString();

    setTimeout(clock, 1000); // updates every one second
  }

  clock();

  // form submission
  searchForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const query = new SearchQuery(searchInput.value.trim());
    searchStatus.textContent = `Searching for: ${query.searchWord}`;
  });
});
