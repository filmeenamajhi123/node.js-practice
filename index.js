const fs = require("fs");

/* 1️⃣ CREATE / WRITE FILE */
fs.writeFileSync("text.txt", "Hello Node.js, I am Filmeena.");
console.log("1. text.txt created successfully");

/* 2️⃣ READ FILE (PRINT RESULT) */
const data = fs.readFileSync("text.txt", "utf8");
console.log("2. File content:", data);

/* 3️⃣ APPEND DATA */
fs.appendFileSync("text.txt", "\nNew line added");
console.log("3. New line appended");

/* 4️⃣ FILE INFO (statSync) */
const info = fs.statSync("text.txt");
console.log("4.1 Is file?", info.isFile());
console.log("4.2 File size:", info.size, "bytes");

/* 5️⃣ RENAME FILE */
fs.renameSync("text.txt", "test.txt");
console.log("5. File renamed to test.txt");

/* 6️⃣ CHECK FILE EXISTS */
const exists = fs.existsSync("test.txt");
console.log("6. Does test.txt exist?", exists);

/* 7️⃣ READ CURRENT DIRECTORY */
const files = fs.readdirSync("./");
console.log("7. Files in current folder:", files);

/* 8️⃣ CREATE FOLDER */
fs.mkdirSync("myFolder");
console.log("8. myFolder created");

/* 9️⃣ REMOVE FOLDER (NEW METHOD) */
fs.rmSync("myFolder", { recursive: true });
console.log("9. myFolder removed");

/* 🔟 DELETE FILE */
fs.unlinkSync("test.txt");
console.log("10.test.txt deleted");
