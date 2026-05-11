// Definición de interfaces para los tipos de usuarios
interface Usuario {
    id: string | number;
    nombre: string;
    email: string;
}

interface Estudiante extends Usuario {
    carrera: string;
    ciclo: number;
}

interface Docente extends Usuario {
    especialidad: string;
    horasSemanales: number;
}

/**
 * Función con sobrecarga para registrar usuarios en la plataforma.
 * Permite manejar lógica específica para Estudiantes y Docentes.
 */

// 1. Firmas de sobrecarga (Overload signatures)
function registrar(usuario: Estudiante): void;
function registrar(usuario: Docente): void;

// 2. Implementación de la función (Implementation signature)
function registrar(usuario: Estudiante | Docente): void {
    console.log("--- Iniciando Proceso de Registro ---");
    console.log(`Nombre: ${usuario.nombre}`);
    console.log(`Email: ${usuario.email}`);

    // Lógica específica según el tipo de usuario
    if ("carrera" in usuario) {
        // TypeScript reconoce que aquí 'usuario' es un Estudiante
        console.log(`Rol: Estudiante`);
        console.log(`Carrera: ${usuario.carrera}`);
        console.log(`Ciclo: ${usuario.ciclo}`);
    } else if ("especialidad" in usuario) {
        // TypeScript reconoce que aquí 'usuario' es un Docente
        console.log(`Rol: Docente`);
        console.log(`Especialidad: ${usuario.especialidad}`);
        console.log(`Horas semanales: ${usuario.horasSemanales}`);
    }

    console.log("Usuario registrado con éxito.\n");
}

// --- Ejemplos de uso ---

const estudiante1: Estudiante = {
    id: "EST-001",
    nombre: "Juan Pérez",
    email: "juan.perez@universidad.edu",
    carrera: "Ingeniería de Software",
    ciclo: 4
};

const docente1: Docente = {
    id: 1024,
    nombre: "Dra. Ana García",
    email: "ana.garcia@universidad.edu",
    especialidad: "Arquitectura de Datos",
    horasSemanales: 40
};

// Llamadas a la función sobrecargada
registrar(estudiante1);
registrar(docente1);
