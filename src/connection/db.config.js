const mysql = require('mysql');

const connection = mysql.createConnection({
    host : 'localhost',
    port: 3306,
    database: 'DATA',
    user: 'root',
    password: 'root'
});

connection.connect(function(err){
    if (err){
        console.log("error occured during connections", err.message )
    }
    else {
        console.log("connection created with mysql ")
    }
});

module.exports=connection;