const http = require("http");

const options = {
  hostname: "backend",
  port: 5000,
  path: "/",
  method: "GET"
};

const server = http.createServer((req, res) => {
  const request = http.request(options, backendRes => {
    let data = "";

    backendRes.on("data", chunk => {
      data += chunk;
    });

    backendRes.on("end", () => {
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(`<h1>Frontend Service</h1><p>${data}</p>`);
    });
  });

  request.end();
});

server.listen(3000, () => {
  console.log("Frontend running on port 3000");
});
