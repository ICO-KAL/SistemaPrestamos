import { MongoClient } from 'mongodb';
const url = 'mongodb://localhost:27017'; // aca pones el servidor de la base de datos   
const db = ''; // el servidor de base de datos

async function connect() {
    try {
        const client = await MongoClient.connect(url);
        const database = client.db(db);
        console.log('Conexión exitosa a la base de datos');
        return database;
    }
    catch (error) {
        console.error('Error al conectar a la base de datos:', error);
    }
}
export default connect;

