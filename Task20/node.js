const fs=require('fs');
fs.readFile('products.json','utf8',(err,data)=>{
  if (err) throw err;
  const products=JSON.parse(data);
  console.log("Product List:");
  products.forEach((product,index)=>{
    console.log(`${index + 1}.${product.name}-₹${product.price}`);
  });
});