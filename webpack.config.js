const path = require('path')

module.exports = {
    mode:'development',//modo 
    entry:'./Frontend/main.js',//arquivo de entrada
    output: {//resultadi final com o arquivo final
    path: path.resolve(__dirname,'public','assets','js'),//vai buscar as informações nesse local
    filename: 'bundle.js' //nome do arquivo final
    },
    module:{
        rules:[{
            exclude: /node_modules/,
            test: /\.js$/, //esse $ serve para entender que o arquivo termina com .js
            use:{
                loader: 'babel-loader',
                options: {
                    presets: ['@babel/env']
                }
            }
        },{
            test: /\.css$/,
            use:['style-loader','css-loader']
        }]
    },
    devtool: 'source-map'//para mapear caso tenha algum erro
}