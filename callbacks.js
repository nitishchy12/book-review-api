const axios = require("axios");

const getBooks = (callback) => {
    axios.get("http://localhost:3000/books")
        .then(response => {
            callback(null, response.data);
        })
        .catch(error => {
            callback(error, null);
        });
};

// Call the function
getBooks((error, data) => {
    if (error) {
        console.log("Error:", error.message);
    } else {
        console.log("Books List:");
        console.log(data);
    }
});
