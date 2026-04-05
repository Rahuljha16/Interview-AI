const userModel = require("../models/user.model")

/**
 *  @name POST registerUserController
 * @description register a new user,expects username,email and password in the request body
 * @access Public
 */

async function registerUserController(req,res) { 
    const { username, email, password } = req.body
}
module.exports = {
    registerUserController
}