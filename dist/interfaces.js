function registrarUsuario(usuario) {
    console.log('Registrando usuario en el sistema');
    console.log(`Nombre: ${usuario.nombre} (${usuario.email})`);
    if ("ciclo" in usuario) {
        console.log(`Rol: Estudiante de ${usuario.carrera} - Ciclo ${usuario.ciclo}`);
    }
    else if ("especialidad" in usuario) {
        console.log(`Rol: Docente de ${usuario.especialidad}`);
        usuario.dictarClase();
    }
    else if ("area" in usuario) {
        console.log(`Rol: Admin de ${usuario.area}`);
        usuario.asignarPermisos();
    }
}
const nuevoEstudiante = {
    id: "ST-2026",
    nombre: "Luis Llatas",
    edad: 20,
    email: "[EMAIL_ADDRESS]",
    activo: true,
    ciclo: 4,
    carrera: "Gestión de Sistemas de Información"
};
const nuevoDocente = {
    id: "DOC-101",
    nombre: "Ing. Maria",
    edad: 35,
    email: "[EMAIL_ADDRESS]",
    activo: true,
    especialidad: "Desarrollo de Software",
    horasSemanales: 40,
    dictarClase() {
        console.log("Iniciando sesión de TypeScript...");
    }
};
const nuevoAdmin = {
    id: "ADM-001",
    nombre: "Admin",
    edad: 45,
    email: "[EMAIL_ADDRESS]",
    activo: true,
    area: "Tecnología",
    nivelAcceso: 10,
    asignarPermisos() {
        console.log("Asignando permisos...");
    }
};
registrarUsuario(nuevoEstudiante);
registrarUsuario(nuevoDocente);
registrarUsuario(nuevoAdmin);
export {};
//# sourceMappingURL=interfaces.js.map