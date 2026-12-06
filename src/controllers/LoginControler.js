const Login = require('../models/LoginModel');


exports.pagLogin = (req,res) =>{
    if(req.session.user) return res.render('Login-logado')
    return res.render('../views/Login.ejs')
}

exports.register = async (req,res) =>{
    try{
    const login = new Login(req.body)
    await login.register()

    if(login.erros.length > 0){
        req.flash('errors',login.erros)
        req.session.save(() =>{
        return res.redirect('index')
        })
        return
    }
    req.flash('success','Usuario cadastrado com sucesso!')
    req.session.save(() =>{
    return res.redirect('index')
    })
    }
    catch(e){
        console.log(e)
       return res.send('../views/404')
    }

}

exports.login = async (req,res) =>{
    try{
    const login = new Login(req.body)
    await login.login()

    if(login.erros.length > 0){
        req.flash('errors',login.erros)
        req.session.save(() =>{
        return res.redirect('index')
        })
        return
    }
    
    req.flash('success','Login efetuado com sucesso!!')
    req.session.user = login.user
    req.session.save(() =>{
    return res.redirect('index')
    })
    }
    catch(e){
        console.log(e)
       return res.send('../views/404')
    }
}

exports.logout = (req,res) => {
    req.session.destroy()//ele destroi tudo
    res.redirect('/')
}
