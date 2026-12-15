class SearchQuery {
  constructor(searchWord) {
    this.searchWord = searchWord;
  }

  get searchWord() {
    return this._searchWord;
  }

  set searchWord(value) {
    this._searchWord = value.trim();
  }
}
