class User {
    constructor(id, name, email, monto, cedula) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.monto = monto;
        this.cedula = cedula;
        this.estadoCliente = {
            active: true,
            bloqueado: undefined,
        };
    }
}

export default User;