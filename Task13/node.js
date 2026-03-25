const fs=require('fs');
fs.readFile('numbers.txt','utf8',(err,data)=>{
    if (err) throw err;
    const numbers=data.split('\n').map(Number);
    const even=numbers.filter(n=>n%2===0);
    fs.writeFile('evenNumbers.txt',even.join('\n'),(err)=>{
        if(err) throw err;
    });
})