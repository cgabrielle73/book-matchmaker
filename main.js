const libraryBooks = [
  {
    id: "book_01",
    title: "The Martian",
    pageCount: 369,
    genres: ["sci-fi", "thriller"],
    contentWarnings: ["strong_language"],
    readingLevel: "intermediate",
  },
  {
    id: "book_02",
    title: "Dune",
    pageCount: 896,
    genres: ["sci-fi", "fantasy", "politics"],
    contentWarnings: ["violence"],
    readingLevel: "advanced",
  },
  {
    id: "book_03",
    title: "The Hobbit",
    pageCount: 310,
    genres: ["fantasy", "adventure"],
    contentWarnings: [],
    readingLevel: "beginner",
  },
  {
    id: "book_04",
    title: "Dark Matter",
    pageCount: 342,
    genres: ["sci-fi", "thriller", "mystery"],
    contentWarnings: ["violence", "existential_dread"],
    readingLevel: "intermediate",
  },
];

const readerProfile = {
  name: "Emma",
  maxPages: 400,
  favoriteGenres: ["sci-fi", "mystery"],
  dealbreakers: ["violence", "gore"],
  readingLevel: "intermediate",
};

const readingDealBreakers = () => {
  return libraryBooks.filter((book) => {
    const dealBreakers = book.contentWarnings.some(
      (content) =>
        book.pageCount > readerProfile.maxPages ||
        readerProfile.dealbreakers.includes(content),
    );
    return !dealBreakers;
  });
};

const main = () => {
  const hasReadingDealBreakers = readingDealBreakers();

  console.log(hasReadingDealBreakers);
};

main();
