const fs=require('fs');
function saveStudent(name,age){
       fs.appendFile('students.txt',`${name}-${age}\n`,(err)=>{
        if(err) throw err;
       });
}
module.exports={ saveStudent };