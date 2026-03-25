const fs=require('fs');

function logNumber(number){
  fs.appendFile('numbers.txt',number + '\n',(err)=>{
    if(err) throw err;
  });
}

module.exports={ logNumber };