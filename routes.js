const express = require("express");
const router = express.Router();

const controladora = require("./src/controllers/homeController")
const LoginControl = require("./src/controllers/LoginControler")    
const contatoControl = require("./src/controllers/ContatoController")

const { loginRequired } = require('./src/middlewares/middleeare')

router.get('/',controladora.index)

//Rotas de login
router.get('/Login/index',LoginControl.pagLogin)
router.post('/Login/register',LoginControl.register)
router.post('/Login/login',LoginControl.login)
router.get('/Login/logout',LoginControl.logout)

//Rotas de contato

router.get('/Contato/index',loginRequired,contatoControl.index)
router.post('/contato/register',loginRequired,contatoControl.register)
router.get('/Contato/index/:id',loginRequired,contatoControl.editindex)
router.post('/Contato/edit/:id',loginRequired,contatoControl.edit)
router.get('/contato/delete/:id',loginRequired,contatoControl.delete)

module.exports = router