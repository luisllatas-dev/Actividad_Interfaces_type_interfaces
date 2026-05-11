type Usuario = {
    id: string | number,
    nombre: string;
    edad?: number;
    email: string;
    activo: Boolean;
}

type Estudiante = Usuario & {
    ciclo: number;
    carrera: string;
    promedio?: number;
}

type Docente = Usuario & {
    especialidad: string;
    horasSemanales: number;
    dictarClase: () => void;
}

//Nuevo tipo 
type Admin = Usuario & {
    area: string;
    nivelAcceso: number;
    asignarPermisos: () => void;
}

type UsuarioPlataforma = Estudiante | Docente | Admin;

function registrarUsuario(usuario: UsuarioPlataforma) {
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

const nuevoEstudiante: UsuarioPlataforma = {
    id: "ST-2026",
    nombre: "Luis Llatas",
    email: "luis@zegel.pe",
    activo: true,
    ciclo: 4,
    carrera: "Gestión de Sistemas de Información"
};

const nuevoDocente: UsuarioPlataforma = {
    id: "DOC-101",
    nombre: "Ing. Maria",
    email: "[EMAIL_ADDRESS]",
    activo: true,
    especialidad: "Desarrollo de Software",
    horasSemanales: 40,
    dictarClase() {
        console.log("Iniciando sesión de TypeScript...");
    }
};

const nuevoAdmin: UsuarioPlataforma = {
    id: "ADM-001",
    nombre: "Admin",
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