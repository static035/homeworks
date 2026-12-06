const showFavoriteMovie = (film, release, genre) => {
    return `Film: ${film}, release date: ${release}, genre: ${genre}`
}

console.log(showFavoriteMovie("Test", 1556, "Old film bruh"))
console.log(showFavoriteMovie("Test2", 1960, "Not old film bruh"))
console.log(showFavoriteMovie("Test3", 1800, "old film"))