const fs=require('fs');
function logTime(message) {
  const currentTime=new Date().toLocaleString();
  const logMessage=`${currentTime}-${message}\n`;
fs.appendFile('timeLog.txt',logMessage,(err) => {
    if (err) throw err;
    console.log("Message logged successfully");
  });
}
module.exports={ logTime };