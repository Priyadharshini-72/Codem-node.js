const fs = require('fs');
const { createGreeting }=require('./greeting');
fs.readFile('names.txt', 'utf8', (err, data)=>{
  const names=data.split('\n');
  const greetings=names.map(createGreeting).join('\n');
  fs.writeFile('greetings.txt',greetings, ()=>{});
});