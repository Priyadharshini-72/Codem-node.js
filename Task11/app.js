const fs=require('fs');
const { generateNumber } = require('./randomNumber');
for(let i=0;i<5;i++){
    fs.appendFileSync('randomNumber.txt',generateNumber()+'\n');
}