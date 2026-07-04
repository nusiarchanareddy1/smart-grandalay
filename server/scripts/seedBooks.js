require('dotenv').config();
const mongoose = require('mongoose');
const Book = require('../models/Book');

const coverFor = (isbn) => `https://covers.openlibrary.org/b/isbn/${isbn}-L.jpg`;

const books = [
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    isbn: '9780735211292',
    publisher: 'Avery',
    category: 'Self-help',
    description: 'A practical guide to building good habits and breaking bad ones.',
    quantity: 5,
    coverImage: coverFor('9780735211292'),
    publishedDate: '2018'
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '9780132350884',
    publisher: 'Prentice Hall',
    category: 'Programming',
    description: 'A handbook of agile software craftsmanship and maintainable code.',
    quantity: 4,
    coverImage: coverFor('9780132350884'),
    publishedDate: '2008'
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
    isbn: '9780262046305',
    publisher: 'MIT Press',
    category: 'Computer Science',
    description: 'A comprehensive textbook covering algorithm design and analysis.',
    quantity: 4,
    coverImage: coverFor('9780262046305'),
    publishedDate: '2022'
  },
  {
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    isbn: '9780062316097',
    publisher: 'Harper',
    category: 'History',
    description: 'A brief history of humankind from early humans to modern society.',
    quantity: 5,
    coverImage: coverFor('9780062316097'),
    publishedDate: '2015'
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '9780743273565',
    publisher: 'Scribner',
    category: 'Fiction',
    description: 'A classic novel about ambition, wealth, and disillusionment.',
    quantity: 3,
    coverImage: coverFor('9780743273565'),
    publishedDate: '2004'
  },
  {
    title: 'The Pragmatic Programmer',
    author: 'Andrew Hunt, David Thomas',
    isbn: '9780135957059',
    publisher: 'Addison-Wesley',
    category: 'Programming',
    description: 'Timeless advice for becoming a more effective software developer.',
    quantity: 4,
    coverImage: coverFor('9780135957059'),
    publishedDate: '2019'
  },
  {
    title: 'Design Patterns',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    isbn: '9780201633610',
    publisher: 'Addison-Wesley',
    category: 'Programming',
    description: 'Reusable object-oriented software design patterns.',
    quantity: 3,
    coverImage: coverFor('9780201633610'),
    publishedDate: '1994'
  },
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    isbn: '9781455586691',
    publisher: 'Grand Central Publishing',
    category: 'Self-help',
    description: 'Rules for focused success in a distracted world.',
    quantity: 4,
    coverImage: coverFor('9781455586691'),
    publishedDate: '2016'
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    isbn: '9780061122415',
    publisher: 'HarperOne',
    category: 'Fiction',
    description: 'A philosophical novel about dreams, courage, and personal legend.',
    quantity: 5,
    coverImage: coverFor('9780061122415'),
    publishedDate: '2006'
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '9780061120084',
    publisher: 'Harper Perennial',
    category: 'Fiction',
    description: 'A landmark novel about justice, childhood, and conscience.',
    quantity: 3,
    coverImage: coverFor('9780061120084'),
    publishedDate: '2006'
  },
  {
    title: 'Computer Networking: A Top-Down Approach',
    author: 'James F. Kurose, Keith W. Ross',
    isbn: '9780136681557',
    publisher: 'Pearson',
    category: 'Computer Science',
    description: 'A modern introduction to computer networking concepts and protocols.',
    quantity: 3,
    coverImage: coverFor('9780136681557'),
    publishedDate: '2020'
  },
  {
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan',
    isbn: '9780073523323',
    publisher: 'McGraw-Hill',
    category: 'Computer Science',
    description: 'Core concepts for database design, querying, and implementation.',
    quantity: 3,
    coverImage: coverFor('9780073523323'),
    publishedDate: '2010'
  },
  {
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne',
    isbn: '9781119800361',
    publisher: 'Wiley',
    category: 'Computer Science',
    description: 'Foundational operating system principles and implementation ideas.',
    quantity: 3,
    coverImage: coverFor('9781119800361'),
    publishedDate: '2021'
  },
  {
    title: 'The Lean Startup',
    author: 'Eric Ries',
    isbn: '9780307887894',
    publisher: 'Crown Business',
    category: 'Business',
    description: 'A methodology for building startups through rapid experimentation.',
    quantity: 4,
    coverImage: coverFor('9780307887894'),
    publishedDate: '2011'
  },
  {
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    isbn: '9780374533557',
    publisher: 'Farrar, Straus and Giroux',
    category: 'Psychology',
    description: 'An exploration of the two systems that drive human thinking.',
    quantity: 4,
    coverImage: coverFor('9780374533557'),
    publishedDate: '2013'
  },
  {
    title: 'A Brief History of Time',
    author: 'Stephen Hawking',
    isbn: '9780553380163',
    publisher: 'Bantam',
    category: 'Science',
    description: 'A classic introduction to cosmology, black holes, and the universe.',
    quantity: 3,
    coverImage: coverFor('9780553380163'),
    publishedDate: '1998'
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    isbn: '9780857197689',
    publisher: 'Harriman House',
    category: 'Finance',
    description: 'Short lessons on wealth, greed, behavior, and financial decisions.',
    quantity: 4,
    coverImage: coverFor('9780857197689'),
    publishedDate: '2020'
  },
  {
    title: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    isbn: '9781612680194',
    publisher: 'Plata Publishing',
    category: 'Finance',
    description: 'Personal finance lessons about assets, liabilities, and investing.',
    quantity: 4,
    coverImage: coverFor('9781612680194'),
    publishedDate: '2017'
  }
];

const seedBooks = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const operations = books.map((book) => ({
      updateOne: {
        filter: { isbn: book.isbn },
        update: {
          $setOnInsert: {
            ...book,
            availableCopies: book.quantity,
            createdAt: new Date()
          }
        },
        upsert: true
      }
    }));

    const result = await Book.bulkWrite(operations);
    const totalBooks = await Book.countDocuments();

    console.log(`Inserted ${result.upsertedCount || 0} new book(s).`);
    console.log(`Total books in catalog: ${totalBooks}`);
    process.exit(0);
  } catch (error) {
    console.error('Book seed failed:', error.message);
    process.exit(1);
  }
};

seedBooks();
