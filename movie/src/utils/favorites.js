// One place for favourites, saved separately for each user
function storageKey() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return `favorites_${user?.email || "guest"}`;
  } catch {
    return "favorites_guest";
  }
}

export function getFavorites() {
  try {
    const key = storageKey();
    // Move favourites saved by the old version to the new key
    const old = localStorage.getItem("favorites");
    if (old && !localStorage.getItem(key)) {
      localStorage.setItem(key, old);
      localStorage.removeItem("favorites");
    }
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

export function saveFavorites(favorites) {
  localStorage.setItem(storageKey(), JSON.stringify(favorites));
}

export function isFavorite(id) {
  return getFavorites().some((m) => m.id === id);
}

// Adds or removes a movie. Returns true if it is now a favourite.
export function toggleFavorite(movie) {
  const favorites = getFavorites();
  const exists = favorites.some((m) => m.id === movie.id);
  saveFavorites(
    exists ? favorites.filter((m) => m.id !== movie.id) : [...favorites, movie]
  );
  return !exists;
}