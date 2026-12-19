const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
 });
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.general = public_users;
const axios = require("axios");

const BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 5000
});

// 1. Get all books (async/await)
async function getAllBooks() {
  const response = await client.get("/books");
  return response.data;
}

// 1b. Get all books (Promise callback)
function getAllBooksCallback(callback) {
  client
    .get("/books")
    .then((response) => callback(null, response.data))
    .catch((err) => callback(err));
}

// 2. Get book by ISBN (Promise / .then())
function getBookByISBN(isbn) {
  const encoded = encodeURIComponent(String(isbn).trim());
  return client.get(`/books/isbn/${encoded}`).then((response) => response.data);
}

// 2b. Get book by ISBN (Promise callback)
function getBookByISBNCallback(isbn, callback) {
  getBookByISBN(isbn)
    .then((data) => callback(null, data))
    .catch((err) => callback(err));
}

// 3. Get books by author (async/await)
async function getBooksByAuthor(author) {
  const response = await client.get("/books/search", {
    params: { author: String(author).trim() }
  });
  return response.data;
}

// 3b. Get books by author (Promise callback)
function getBooksByAuthorCallback(author, callback) {
  getBooksByAuthor(author)
    .then((data) => callback(null, data))
    .catch((err) => callback(err));
}

// 4. Get books by title (async/await)
async function getBooksByTitle(title) {
  const response = await client.get("/books/search", {
    params: { title: String(title).trim() }
  });
  return response.data;
}

// 4b. Get books by title (Promise callback)
function getBooksByTitleCallback(title, callback) {
  getBooksByTitle(title)
    .then((data) => callback(null, data))
    .catch((err) => callback(err));
}

module.exports = {
  getAllBooks,
  getAllBooksCallback,
  getBookByISBN,
  getBookByISBNCallback,
  getBooksByAuthor,
  getBooksByAuthorCallback,
  getBooksByTitle,
  getBooksByTitleCallback
};
