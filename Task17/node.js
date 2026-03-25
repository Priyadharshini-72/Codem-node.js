const fs=require('fs');
fs.readFile('text.txt','utf8',(err,data)=>{
  const words=data.split(' ');
  const unique=[...new Set(words)];
  fs.writeFile('uniqueWords.txt',unique.join('\n'),()=>{});
});