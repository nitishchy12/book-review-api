const axios = require("axios");

function getBooksByTitle(title) {
    return axios
        .get(`http://localhost:3000/books/title/${title}`)
        .then(response => {
            return response.data;
        })
        .catch(error => {
            console.error("Error fetching book by title:", error.message);
        });
}

// Call function
const title = "Node.js for Beginners";

getBooksByTitle(title).then(book => {
    console.log("Book details for title:", title);
    console.log(book);
});
