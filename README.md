## Node.js URL Shortener (MVC + MySQL + API + EJS Layouts)

This is a clean and simple URL Shortener project built with:

Node.js (Express.js)
MySQL database
EJS + express-ejs-layouts
MVC Architecture
API-based routes (prefixed with /api)
Controllers for all logic
Async/Await 

## Installation
1.Clone the project
git clone <repo-url>
cd node-short-url

2.Install dependencies
npm install

#MySQL Database Setup
CREATE DATABASE shortener;

USE shortener;

CREATE TABLE urls (
    id INT AUTO_INCREMENT PRIMARY KEY,
    short_id VARCHAR(10) NOT NULL,
    long_url TEXT NOT NULL
);


## Api EndPoints
1.POST /api/shorten

Body:
{
  "longUrl": "https://example.com/page"
}

Response:
{
  "shortUrl": "http://localhost:3000/api/abc123"
}

2.Redirect Short URL
GET /api/:id
Example:
http://localhost:3000/api/abc123

It redirects to original long URL.


