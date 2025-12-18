exports.healthCheck = (req, res) => {
    res.json({
      status: "OK",
      message: "Node API is running 🚀",
    });
  };
  