import http from 'http';

const server = http.createServer((req, res) => {
    // req = request (what came from the browser)
    // res = response (what we send back)
    console.log("Someone visited the server!");
    // 1. Tell the browser what kind of data we are sending (HTML)
    res.writeHead(200, { 'Content-Type': 'text/html' });
    // 2. Send the data
    if(req.url === '/') {
        res.end('<h1> Welcome to the Home Page </h1>')
    } else if (req.url === '/about') {
        res.end('<h1>About us page</h1>')
    } else {
        res.end('<h1>404 Page not found</h1>')
    }
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}...`)
})