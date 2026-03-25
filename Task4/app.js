const fs=require('fs');
fs.readFile('paragraph.txt','utf8',(err,data)=>{
    if(err) throw err;
    const words=data.split(/\s+/);
    console.log("Total Words:",words.length);
});