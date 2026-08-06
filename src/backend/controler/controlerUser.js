import userService from '../services/servicesGestionUsers.js';
import User from '../model/modelUser.js';

function buildUserFromBody(body = {}) {
    const { id, name, email, monto, cedula } = body;
    return new User(id, name, email, monto, cedula);
}

async function getUsersController(req, res) {
    try {
        const users = await userService.getUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener los usuarios',
            error: error.message,
        });
    }
}

async function getUserByIdController(req, res) {
    try {
        const user = await userService.readUser(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        return res.status(200).json(user);
    } catch (error) {
        return res.status(500).json({
            message: 'Error al buscar el usuario',
            error: error.message,
        });
    }
}

async function createUserController(req, res) {
    try {
        const user = buildUserFromBody(req.body);
        const insertedId = await userService.createUser(user);
        return res.status(201).json({
            message: 'Usuario creado correctamente',
            insertedId,
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Error al crear el usuario',
            error: error.message,
        });
    }
}

async function updateUserController(req, res) {
    try {
        const updated = await userService.updateUser(req.params.id, req.body);
        if (!updated) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        return res.status(200).json({ message: 'Usuario actualizado correctamente' });
    } catch (error) {
        return res.status(500).json({
            message: 'Error al actualizar el usuario',
            error: error.message,
        });
    }
}

async function deleteUserController(req, res) {
    try {
        const deleted = await userService.deleteUser(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }
        return res.status(200).json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        return res.status(500).json({
            message: 'Error al eliminar el usuario',
            error: error.message,
        });
    }
}

export default {
    getUsersController,
    getUserByIdController,
    createUserController,
    updateUserController,
    deleteUserController,
};


