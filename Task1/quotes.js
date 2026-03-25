const quotes=["Belive in yourself","Never give up","Dream and achieve big","Failure is the key to success"];
function getRandomQuote(){
    return quotes[Math.floor(Math.random()*quotes.length)];
}
module.exports=getRandomQuote; 