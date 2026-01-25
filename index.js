const fs = require('fs');
const csv = require('csv-parser');

const inputFilePath = 'input_countries.csv';
const canadaFilePath = 'canada.txt';
const usaFilePath = 'usa.txt';

// a. Delete canada.txt and usa.txt if they already exist
[canadaFilePath, usaFilePath].forEach(file => {
    if (fs.existsSync(file)) {
        fs.unlinkSync(file);
        console.log(`${file} deleted.`);
    }
});

// Create write streams and add headers
const canadaStream = fs.createWriteStream(canadaFilePath);
const usaStream = fs.createWriteStream(usaFilePath);

const header = 'country,year,population\n';
canadaStream.write(header);
usaStream.write(header);

// b & c. Filter data and write to files
fs.createReadStream(inputFilePath)
    .pipe(csv())
    .on('data', (row) => {
        const country = row.country.toLowerCase();
        const dataLine = `${country},${row.year},${row.population}\n`;

        if (country === 'canada') {
            canadaStream.write(dataLine);
        } else if (country === 'united states') {
            usaStream.write(dataLine);
        }
    })
    .on('end', () => {
        canadaStream.end();
        usaStream.end();
        console.log('CSV file successfully processed and filtered.');
    });
