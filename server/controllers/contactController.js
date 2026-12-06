exports.contactForm = (req, res) => {
  const { name, email, message } = req.body;

  console.log("Message received:", { name, email, message });

  res.json({
    success: true,
    message: "Your message has been received!",
  });
};
