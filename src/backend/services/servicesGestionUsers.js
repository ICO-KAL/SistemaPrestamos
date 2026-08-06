import {connect} from '../config/sistemaPrestamos_BD.js';
import { ObjectId } from 'mongodb';
import { MongoClient } from 'mongodb';

const url = 'mongodb://localhost:27017'; // aca pones el servidor de la base de datos   
const client = new MongoClient(url);

await client.connect();
const db = client.db('nombre_de_tu_base_de_datos'); // el nombre de tu base de datos

async function getUsers() {
    try {
        const usersCollection = db.collection('users');
        const users = await usersCollection.find().toArray();
        return users;
    } catch (error) {
        console.error('Error al obtener los usuarios:', error);
        throw error;
    }
}
async function deleteUser(userId) {
    try {
        const usersCollection = db.collection('users');
        const result = await usersCollection.deleteOne({ _id: new ObjectId(userId) });
        return result.deletedCount > 0;
    } catch (error) {
        console.error('Error al eliminar el usuario:', error);
        throw error;
    }
}

async function updateUser(userId, updatedData) {
    try {
        const usersCollection = db.collection('users');
        const result = await usersCollection.updateOne(
            { _id: new ObjectId(userId) },
            { $set: updatedData }
        );
        return result.modifiedCount > 0;
    }
    catch (error) {
        console.error('Error al actualizar el usuario:', error);
        throw error;
    }
}

async function createUser(userData) {
    try {
        const usersCollection = db.collection('users');
        const result = await usersCollection.insertOne(userData);
        return result.insertedId;
    } catch (error) {
        console.error('Error al crear el usuario:', error);
        throw error;
    }
}

async function readUser(userId) {
    try {
        const usersCollection = db.collection('users');
        const user = await usersCollection.findOne({ _id: new ObjectId(userId) });
        return user;
    } catch (error) {
        console.error('Error al leer el usuario:', error);
        throw error;
    }
}

export default {
    getUsers,
    deleteUser,
    updateUser,
    createUser,
    readUser
};
