const axios = require("axios");

function getBookByISBN(isbn) {
    return axios
        .get(`http://localhost:3000/books/isbn/${isbn}`)
        .then(response => {
            return response.data;
        })
        .catch(error => {
            console.error("Error fetching book:", error.message);
        });
}

// Call the function
const isbn = "9780001";   

getBookByISBN(isbn).then(book => {
    console.log("Book Details by ISBN:");
    console.log(book);
});
