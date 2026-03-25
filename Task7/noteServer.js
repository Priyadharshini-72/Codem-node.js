const fs=require('fs');
function saveNote(noteText){
    fs.appendFile('notes.txt',noteText+'\n',(err)=>{
        if(err) throw err;
    });
}
module.exports={ saveNote};