const mongoose = require('mongoose');
const validator = require('validator')
const bcryptjs = require('bcryptjs')

const LoginSchema = new mongoose.Schema({
    email: { type: String, require: true },
    password: { type: String, require: true },
})

const LoginModel = mongoose.model('Login', LoginSchema);



class Login {
    constructor(body) {
        this.body = body;
        this.erros = [];
        this.user = null;
    }

    async login(){
        this.valida();
        if (this.erros.length > 0) return 
        this.user = await LoginModel.findOne({email: this.body.email})//procura no db se já existe esse EMAIL
    //o findOnde tras o objeto inteiro 
        if(!this.user) {
            this.erros.push('Usúario não existe')
            return
        }

        if(!bcryptjs.compareSync(this.body.password,this.user.password)){
            this.erros.push('Senha inválida')
            this.user = null
            return
        }
    }

    async register() {
        this.valida();
        if (this.erros.length > 0) return this.erros

        await this.userExiste()

        if (this.erros.length > 0) return this.erros
        const salt = bcryptjs.genSaltSync()
        this.body.password = bcryptjs.hashSync(this.body.password, salt)

         this.user = await LoginModel.create(this.body)
 
    }

    async userExiste(){
    this.user = await LoginModel.findOne({email: this.body.email})//procura no db se já existe esse EMAIL
    if(this.user) this.erros.push('Usúario já existente.')
    }

    valida() {
        this.cleanUp();

        //Email precisa ser válido
        if (!validator.isEmail(this.body.email)) this.erros.push('E-mail inválido')

        //Senha precisa ter entre 3 a 10 caracter 
        if (this.body.password.length < 3 || this.body.password.length >= 10) {
            this.erros.push('A senha precisa ter entre 3 a 10 caracteres.')
        }
    }

    cleanUp() {
        for (let key in this.body) {//esse cara só vê o name
            if (typeof this.body[key] !== 'string') {
                this.body[key] = ''
            }
        }

        this.body = {
            email: this.body.email,
            password: this.body.password
        }
    }
}

module.exports = Login;