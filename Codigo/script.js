let registros = [

    {
        nombre: "Carlos Rodríguez",
        codigo: "2026001",
        carrera: "Ingeniería de Sistemas",
        materia: "Programación",
        nota1: 4.5,
        nota2: 4.0,
        nota3: 4.7
    },

    {
        nombre: "María González",
        codigo: "2026002",
        carrera: "Administración",
        materia: "Matemáticas",
        nota1: 3.8,
        nota2: 4.2,
        nota3: 3.9
    },

    {
        nombre: "Pedro Martínez",
        codigo: "2026003",
        carrera: "Ingeniería de Sistemas",
        materia: "Bases de Datos",
        nota1: 2.5,
        nota2: 3.0,
        nota3: 2.8
    },

    {
        nombre: "Laura Sánchez",
        codigo: "2026004",
        carrera: "Diseño",
        materia: "Inglés",
        nota1: 4.8,
        nota2: 4.5,
        nota3: 4.9
    }

];


/* =========================
   ELEMENTOS HTML
========================= */

const formulario =
    document.getElementById("formNotas");

const tabla =
    document.getElementById("tablaNotas");

const buscador =
    document.getElementById("buscar");


/* =========================
   MOSTRAR REGISTROS
========================= */

function mostrarRegistros(lista = registros) {

    tabla.innerHTML = "";


    if (lista.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td
                    colspan="10"
                    class="sin-registros"
                >
                    No se encontraron registros.
                </td>
            </tr>
        `;

        return;
    }


    lista.forEach((registro) => {

        const promedio =
            (
                registro.nota1 +
                registro.nota2 +
                registro.nota3
            ) / 3;


        const promedioFinal =
            promedio.toFixed(2);


        const aprobado =
            promedio >= 3;


        const indice =
            registros.indexOf(registro);


        const fila =
            document.createElement("tr");


        fila.innerHTML = `

            <td>
                <strong>
                    ${registro.nombre}
                </strong>
            </td>

            <td>
                ${registro.codigo}
            </td>

            <td>
                ${registro.carrera}
            </td>

            <td>
                ${registro.materia}
            </td>

            <td>
                ${registro.nota1.toFixed(1)}
            </td>

            <td>
                ${registro.nota2.toFixed(1)}
            </td>

            <td>
                ${registro.nota3.toFixed(1)}
            </td>

            <td class="nota">
                ${promedioFinal}
            </td>

            <td>
                <span class="${
                    aprobado
                        ? "aprobado"
                        : "reprobado"
                }">

                    ${
                        aprobado
                            ? "Aprobado"
                            : "Reprobado"
                    }

                </span>
            </td>

            <td>

                <button
                    class="btn-delete"
                    onclick="eliminarRegistro(${indice})"
                >
                    Eliminar
                </button>

            </td>

        `;


        tabla.appendChild(fila);

    });


    actualizarResumen();
}


/* =========================
   REGISTRAR ESTUDIANTE
========================= */

formulario.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const nombre =
            document.getElementById(
                "nombre"
            ).value.trim();


        const codigo =
            document.getElementById(
                "codigo"
            ).value.trim();


        const carrera =
            document.getElementById(
                "carrera"
            ).value;


        const materia =
            document.getElementById(
                "materia"
            ).value;


        const nota1 =
            parseFloat(
                document.getElementById(
                    "nota1"
                ).value
            );


        const nota2 =
            parseFloat(
                document.getElementById(
                    "nota2"
                ).value
            );


        const nota3 =
            parseFloat(
                document.getElementById(
                    "nota3"
                ).value
            );


        /* =========================
           VALIDACIÓN
        ========================= */

        if (
            nota1 < 0 ||
            nota1 > 5 ||
            nota2 < 0 ||
            nota2 > 5 ||
            nota3 < 0 ||
            nota3 > 5
        ) {

            alert(
                "Las notas deben estar entre 0.0 y 5.0."
            );

            return;
        }


        /* =========================
           CREAR REGISTRO
        ========================= */

        const nuevoRegistro = {

            nombre: nombre,

            codigo: codigo,

            carrera: carrera,

            materia: materia,

            nota1: nota1,

            nota2: nota2,

            nota3: nota3

        };


        registros.push(
            nuevoRegistro
        );


        /* =========================
           LIMPIAR FORMULARIO
        ========================= */

        formulario.reset();


        /* =========================
           ACTUALIZAR TABLA
        ========================= */

        mostrarRegistros();


        alert(
            "Estudiante registrado correctamente."
        );

    }
);


/* =========================
   ELIMINAR REGISTRO
========================= */

function eliminarRegistro(indice) {

    const confirmar =
        confirm(
            "¿Está seguro de eliminar este registro?"
        );


    if (!confirmar) {
        return;
    }


    registros.splice(
        indice,
        1
    );


    mostrarRegistros();

}


/* =========================
   BUSCADOR
========================= */

buscador.addEventListener(
    "input",
    function () {

        const texto =
            buscador.value
                .toLowerCase()
                .trim();


        const resultados =
            registros.filter(
                function (registro) {

                    return (

                        registro.nombre
                            .toLowerCase()
                            .includes(texto)

                        ||

                        registro.codigo
                            .toLowerCase()
                            .includes(texto)

                        ||

                        registro.carrera
                            .toLowerCase()
                            .includes(texto)

                        ||

                        registro.materia
                            .toLowerCase()
                            .includes(texto)

                    );

                }
            );


        mostrarRegistros(
            resultados
        );

    }
);


/* =========================
   ACTUALIZAR RESUMEN
========================= */

function actualizarResumen() {


    /* =========================
       ESTUDIANTES
    ========================= */

    const estudiantes =
        new Set(
            registros.map(
                registro =>
                    registro.codigo
            )
        );


    /* =========================
       MATERIAS
    ========================= */

    const materias =
        new Set(
            registros.map(
                registro =>
                    registro.materia
            )
        );


    /* =========================
       PROMEDIO
    ========================= */

    let sumaPromedios = 0;

    let aprobados = 0;


    registros.forEach(
        function (registro) {

            const promedio =
                (
                    registro.nota1 +
                    registro.nota2 +
                    registro.nota3
                ) / 3;


            sumaPromedios +=
                promedio;


            if (promedio >= 3) {

                aprobados++;

            }

        }
    );


    const promedioGeneral =

        registros.length > 0

            ? sumaPromedios /
              registros.length

            : 0;


    /* =========================
       ACTUALIZAR HTML
    ========================= */

    document.getElementById(
        "totalEstudiantes"
    ).textContent =
        estudiantes.size;


    document.getElementById(
        "totalMaterias"
    ).textContent =
        materias.size;


    document.getElementById(
        "promedioGeneral"
    ).textContent =
        promedioGeneral.toFixed(2);


    document.getElementById(
        "totalAprobados"
    ).textContent =
        aprobados;

}


/* =========================
   INICIAR SISTEMA
========================= */

mostrarRegistros();
actualizarResumen();
