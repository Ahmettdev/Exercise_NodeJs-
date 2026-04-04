import express from 'express';
const app = express();
const PORT = 3000;

app.use(express.json());

let books = [
  { id: 1, title: 'Atomic Habits', author: 'James Clear' },
  { id: 2, title: 'Deep Work', author: 'Cal Newport' }
];

// post request to add a new book

app.post('/books', (req, res) => {
    const { title, author } = req.body;
 const newBook = {
    id: books.length + 1,
    title,
    author
 }
 if (!title || !author) {
    return res.status(400).json({ error: 'Title and author are required' });
 }
    books.push(newBook);
    res.json(`Book  ${newBook.title} added successfully`);
    res.status(201).json(newBook);
});

// 👇 Your routes go here
app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/books/:id', (req, res) => {
    const BookId = books.find(u => u.id == req.params.id);
    if (!BookId) return res.status(404).json(`Book with id ${req.params.id} not found`);
    res.json(BookId);
});

app.put('/books/:id', (req, res) => {
    const BookId = books.find(u => u.id == req.params.id);
    if (!BookId) return res.status(404).json(`Book with id ${req.params.id} not found`);
    const { title, author } = req.body;
    BookId.title = title;
    BookId.author = author;
    res.json(BookId);
});

app.delete('/books/:id', (req, res) => {
    const BooK_Id = books.filter(u => u.id != req.params.id);
    if (BooK_Id.length === 0) return res.status(404).json(`Book with id ${req.params.id} not found`);
    books = BooK_Id;
    res.json(`Book with id ${req.params.id} deleted successfully`);
});


app.get('/books/search', (req, res) => {
    const author = req.query.author;
    const filteredBooks = books.filter(book => book.author.toLowerCase().includes(author.toLowerCase()));
    res.json(filteredBooks);
});


app.use((req, res) => {
    res.status(404).json('Route not found');
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
