class Alumno {
    constructor(nombre, apellido, edad, genero) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.genero = genero;
    }
}

// const alumno = new Alumno('Juan', 'Perez', 20, 'Masculino');

const listaAlumnos = [];

const agregarAlumno = () => {
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const edad = document.getElementById('edad').value;
    const genero = document.getElementById('genero').value;
    listaAlumnos.push(new Alumno(nombre, apellido, edad, genero));



    console.log(listaAlumnos);
    
}

