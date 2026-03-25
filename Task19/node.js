const fs=require('fs');
fs.readdir('assets',(err,files)=>{
  if (err) throw err;
  const fileList=files.join('\n');
fs.writeFile('fileList.txt',fileList,(err)=>{
    if (err) throw err;
console.log("File list saved successfully");
  });
});