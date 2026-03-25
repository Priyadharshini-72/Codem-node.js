const fs=require('fs');
fs.readFile('story.txt','utf8',(err,data)=> {
    const lines=data.split('\n').length;
    console.log("Total Lines:", lines);
});