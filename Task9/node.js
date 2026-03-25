const fs=require('fs');
fs.readFile('article.txt','utf8',(err,data) => {
  if (err) throw err;
  const count=(data.match(/Node\.js/g) || []).length;
  console.log(`Word "Node.js"found ${count}times`);
});