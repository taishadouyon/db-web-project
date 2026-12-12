class Character {
  constructor(data) {
    this.characterName = data.name;
    this.characterId = data.slug;
    this.info = data.description;
  }

  // character name
  get characterName() {
    return this._characterName;
  }

  set characterName(value) {
    if (value) {
      this._characterName = value;
    } else {
      this._characterName = "Unknown Character";
    }
  }

  // character id
}
