exports.logger = () => {
  const startTime = Date.now(); // request start time
  res.on("finish", () => {
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    console.log(
      `Method: ${req.method}, 
        URL: ${req.url}, 
        Status: ${res.statusCode}, 
        Time: ${Date().toLocaleString()}, 
        Response Time: ${responseTime}ms`,
    );
  });
};
