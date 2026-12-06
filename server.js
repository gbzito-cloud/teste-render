require('dotenv').config()

const express = require('express')
const app = express();
const mongoose = require('mongoose');
mongoose.connect(process.env.CONNECTIONSTRING)
    .then(() => {
        console.log('Conectado ao MongoDB!');
    })
    .catch(e => {
        console.log('Erro ao conectar ao MongoDB:', e);
    });

const session = require('express-session');
const MongoStore =  require('connect-mongo')(session);
const flash = require('connect-flash')
const routes = require("./routes")
const path = require('path')
const helmet = require('helmet')
const csrf = require('csurf')
const { meuMiddleware,checkCsrfError, csrfMiddleware} = require('./src/middlewares/middleeare')

app.use(helmet())
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.static(path.resolve(__dirname, 'Public')))

const sessionOptions = session({
  secret: process.env.SESSION_SECRET,
  store: new MongoStore({ mongooseConnection:mongoose.connection }),
  resave:false,
  saveUninitialized:false,
  cookie:{
    maxAge: 1000 * 60 * 60 * 24 * 7,
    httpOnly:true
  },
});

app.use(sessionOptions);
app.use(flash())

app.set('views', path.resolve(__dirname, 'src', 'views'))
app.set('view engine', 'ejs')

app.use(csrf())
app.use(meuMiddleware)
app.use(csrfMiddleware)
app.use(checkCsrfError)
app.use(routes)

app.on('Pronto', () => {
  app.listen(process.env.PORT || 3000, '0.0.0.0', () => {
    console.log('Acessar http://localhost:3000')
    console.log('Servidor executando na porta 3000')
  })
})