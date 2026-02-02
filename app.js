/*console.log('Heloo world');
const cat = require('cat-me')//assign variable to use the package
console.log(cat());
//const cat_name = require('cat-names');
//const randomCatName = cat_name[Math.floor(Math.random() * cat_name.length)];
console.log(randomCatName);*/
const express = require('express')
const app = express()
app.get('/',(req,res)=>{res.send('this is from express')})// '/' to get output at the port itself
app.listen(3000,()=>console.log('the port is active at 3000 ig'))// it contains 2 parameters app.listen
app.get('/home',(req,res)=>{res.send("this is home")})
app.get('/profile',(req,res)=>{res.send('this is profile')})
/*const http = require('http') //no need to install anything again,This is a built-in Node.js function. It tells Node to go into its library, find the HTTP module (which handles data transfer over the web), and pull it into your file so you can use its features.
const server = http.createServer((req,res)=>{res.end("this is  server!!!!")})//
server.listen(3000);// npx nodemon aap.js no need to start the server agina nd again0*/