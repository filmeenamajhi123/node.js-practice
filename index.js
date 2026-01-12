const fs = require('fs');

// fs.writeFile("test.txt", "Hello Node.js, I am Filmeena", (err) => {
//     if(err) throw err;
//     console.log('file created successfully');
// })

fs.writeFileSync("test.txt", "Hello Node.js, I am sync Filmeena",);
console.log("File written successfully in sync.");


// fs.readFile("test.txt", "utf8", (err, data) => {
//     if(err) {
//         console.log(err);
//     }
//     console.log(data);
// })

let data = fs.readFileSync("test.txt", "utf8");
console.log(data);

fs.appendFileSync('test.txt', "\nNew line");
