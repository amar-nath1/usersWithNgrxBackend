const { createUser, getUsers } = require('../services/user.service');

const createUserController = async (req, res) => {
  debugger;
  try {
    const userData = req.body;
    const user = await createUser(userData);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getUsersController = async (req, res) => {
  try {
    const users = await getUsers();
    res.status(200).json(users);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.createUserController = createUserController;
exports.getUsersController = getUsersController;