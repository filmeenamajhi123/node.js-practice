const { log } = require('console');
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

// fs.appendFileSync('test.txt', "\nNew line");

// fs.writeFileSync("text.txt", "Hello node.js I am filmeena");
// console.log("file created successfully");

// fs.unlinkSync("text.txt");
// console.log("file text.txt has deleted");

fs.renameSync("test.txt", "text.txt");
console.log("file name is changed");

// fs.mkdirSync("file-system");
// console.log("new folder made successfully");

// fs.rmdirSync("file-system");
// console.log("folder name removed successfully");

fs.readdirSync('./');
console.log("read file inside the fs folder");

let a = fs.existsSync("test.txt");
console.log(a);
