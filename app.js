const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Docker Assignment</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 50px; }
          .container { max-width: 800px; margin: 0 auto; }
          h1 { color: #0066cc; }
          .info { background: #f0f0f0; padding: 15px; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🐳 Docker Assignment Application</h1>
          <div class="info">
            <p><strong>Application Status:</strong> Running in Docker Container</p>
            <p><strong>Port:</strong> 3000</p>
            <p><strong>Timestamp:</strong> ${new Date().toISOString()}</p>
            <p><strong>Hostname:</strong> ${require('os').hostname()}</p>
          </div>
          <h2>Assignment Requirements:</h2>
          <ul>
            <li>✅ Version control using GitHub</li>
            <li>✅ Containerization using Docker</li>
            <li>✅ Docker commands for image and container management</li>
          </ul>
        </div>
      </body>
    </html>
  `;
  
  res.end(html);
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
