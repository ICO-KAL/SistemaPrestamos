const mongo = require('mongoose')
const url = 'la url de la base de datos que quieres usar';

async function connectionData(){
    try{
        const connection = await mongo.connect(url);
        console.log('conexion de la base de datos esta completada');
        console.log(`Servidor: ${connection.connection.host}`)
        console.log(`Base de datos ${connection.connection.name}`)
    }
    catch(err){
        console.log(err);
        throw new Error('Error de conexion');
    }
}

export default connectionDatac;