const express = require('express')
const app = express()

app.use(express.json())

const books = [
    {
        "id":1,
        "title":"Chatrpathi Shivaji Maharaj",
        "author":"Balasaheb Savarkar",
    },{
        "id":2,
        "title":"The Alchemist",
        "author":"Paulo Coelho",
    },{
        "id":3,
        "title":"Maharana Pratap",
        "author":"Rim Hooja"
    },{
        "id":4,
        "title":"The Monk Who Sold His Ferrari",
        "author":"Robin Sharma"
    }
]

app.get('/books', (req, res) => {
    res.json(books)
})

app.post('/createBook', (req,res) => {
    const id = books.length + 1
    const title = req.body.title 
    const author = req.body.author
    const newBook = {
        id,
        title,
        author
    }
    books.push(newBook)
    res.status(201).end('Book created successfully').json(newBook)
})

app.post('/updateBook/:id', (req,res) => {
    const id = parseInt(req.params.id)
    const updatedTitle = req.body.title
    const updatedAuthor = req.body.author

    const bookIndex = books.findIndex(book => book.id === id)

    if (bookIndex !== -1) {
        books[bookIndex] = { ...books[bookIndex], title: updatedTitle, author: updatedAuthor }
        res.status(200).end(`Update Success`).json(books[bookIndex])
    } else {
        res.status(404).end('Book not found')
    }
})

app.delete('/deleteBook/:id', (req,res) => {
    const id = parseInt(req.params.id)
    const bookIndex = books.findIndex(book => book.id === id)

    if (bookIndex !== -1) {
        const deletedBook = books.splice(bookIndex, 1)
        res.status(200).end('Book deleted successfully').json(deletedBook[0])
    } else {
        res.status(404).end('Book not found')
    }
})

app.listen(3000, () => {
    console.log(`Books API Server started at http://localhost:3000`);
})