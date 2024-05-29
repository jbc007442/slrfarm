const express = require("express");
const next = require("next");
require("dotenv").config()
const port = parseInt(process.env.PORT, 10) || 2001;
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    const server = express();
    server.use("/invoices", express.static(__dirname + "/public/invoices"));
    server.use("/liveness/kyc", express.static(__dirname + "/public/liveness/kyc"));
    server.all("*", (req, res) => {
        return handle(req, res);
    });
    server.listen(port, (err) => {
        if (err) throw err;
        console.log(`> Ready on http://localhost:${port}`);
    });
});