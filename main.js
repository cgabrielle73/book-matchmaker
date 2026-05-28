const libraryBooks = [
  {
    id: "book_01",
    title: "The Martian",
    pageCount: 369,
    genres: ["sci-fi", "mystery", "thriller"],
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
    pageCount: 410,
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
  favoriteGenres: ["sci-fi", "mystery", "thriller"],
  dealbreakers: ["violence", "gore"],
  readingLevel: "intermediate",
};

const readingDealBreakers = () => {
  return libraryBooks.filter((book) => {
    const exceedPageCountMax = book.pageCount > readerProfile.maxPages;
    const dealBreakers = book.contentWarnings.some((content) =>
      readerProfile.dealbreakers.includes(content),
    );
    return !exceedPageCountMax && !dealBreakers;
  });
};

const findRecommendedBooks = (hasReadingDealBreakers) => {
  return hasReadingDealBreakers.map((book) => {
    let score = 0;

    if (book.readingLevel === readerProfile.readingLevel) {
      score += 40;
    } else {
      score += 10;
    }
    let genreBonus = 0;
    readerProfile.favoriteGenres.forEach((favoriteGenre) => {
      if (book.genres.includes(favoriteGenre)) {
        genreBonus += 30;
      }
    });

    if (genreBonus > 60) {
      genreBonus = 60;
    }

    score += genreBonus;

    return {
      bookId: book.id,
      title: book.title,
      matchScore: score,
    };
  });
};

const main = () => {
  const hasReadingDealBreakers = readingDealBreakers();

  const recommendedBooks = findRecommendedBooks(hasReadingDealBreakers);

  const sortedBooks = recommendedBooks.sort(
    (a, b) => b.matchScore - a.matchScore,
  );

  const finalOutput = {
    readerName: readerProfile.name,
    totalBooksScanned: libraryBooks.length,
    recommendedBooksFound: recommendedBooks.length,
    recommendations: [...sortedBooks],
  };

  return JSON.stringify(finalOutput, null, 2);
};

main();
