const fs = require('fs');

fs.writeFile("text.txt", "Hello Node.js, I am Filmeena", (err) => {
    if(err) throw err;
    console.log('file created successfully');
})