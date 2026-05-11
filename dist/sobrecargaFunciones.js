// 2. Implementación de la función (Implementation signature)
function registrar(usuario) {
    console.log("--- Iniciando Proceso de Registro ---");
    console.log(`Nombre: ${usuario.nombre}`);
    console.log(`Email: ${usuario.email}`);
    // Lógica específica según el tipo de usuario
    if ("carrera" in usuario) {
        // TypeScript reconoce que aquí 'usuario' es un Estudiante
        console.log(`Rol: Estudiante`);
        console.log(`Carrera: ${usuario.carrera}`);
        console.log(`Ciclo: ${usuario.ciclo}`);
    }
    else if ("especialidad" in usuario) {
        // TypeScript reconoce que aquí 'usuario' es un Docente
        console.log(`Rol: Docente`);
        console.log(`Especialidad: ${usuario.especialidad}`);
        console.log(`Horas semanales: ${usuario.horasSemanales}`);
    }
    console.log("Usuario registrado con éxito.\n");
}
// --- Ejemplos de uso ---
const estudiante1 = {
    id: "EST-001",
    nombre: "Juan Pérez",
    email: "juan.perez@universidad.edu",
    carrera: "Ingeniería de Software",
    ciclo: 4
};
const docente1 = {
    id: 1024,
    nombre: "Dra. Ana García",
    email: "ana.garcia@universidad.edu",
    especialidad: "Arquitectura de Datos",
    horasSemanales: 40
};
// Llamadas a la función sobrecargada
registrar(estudiante1);
registrar(docente1);
export {};
//# sourceMappingURL=sobrecargaFunciones.js.map