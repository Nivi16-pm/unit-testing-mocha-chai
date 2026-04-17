const userService = require('../services/userService');

exports.getUser = (req, res) => {
  try {
    const user = userService.getUser(req.params.id);
    res.status(200).json(user);
  } catch (e) {
    res.status(400).send(e.message);
  }
};
