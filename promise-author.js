const axios = require("axios");

function getBooksByAuthor(author) {
    return axios
        .get(`http://localhost:3000/books/author/${author}`)
        .then(response => {
            return response.data;
        })
        .catch(error => {
            console.error("Error fetching books:", error.message);
        });
}

// Call function
const author = "John Doe";  
getBooksByAuthor(author).then(books => {
    console.log("Books written by:", author);
    console.log(books);
});
