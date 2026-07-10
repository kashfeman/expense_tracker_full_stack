const dns = require("dns");

console.log("Node version:", process.version);
console.log("Default DNS servers:", dns.getServers());

dns.setServers(["8.8.8.8", "8.8.4.4"]);

console.log("After setServers:", dns.getServers());

dns.resolveSrv(
  "_mongodb._tcp.cluster0.rr0ywqg.mongodb.net",
  (err, records) => {
    if (err) {
      console.error(err);
    } else {
      console.log(records);
    }
  }
);