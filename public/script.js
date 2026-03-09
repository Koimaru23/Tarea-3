var apiUrl = 'http://localhost:3000/users';

//Obtener y mostrar usuarios
function obtenerUsuarios() {
    fetch(apiUrl)
        .then(function (respuesta) {
            return respuesta.json();
        })
        .then(function (usuarios) {
            var cuerpoTabla = document.getElementById('userTableBody');
            cuerpoTabla.innerHTML = '';

            //Para agregar a los usuarios
            for (var i = 0; i < usuarios.length; i++) {
                var usuario = usuarios[i];
                var fila = document.createElement('tr');

                var claseEtiqueta = usuario.estado === 'Activo' ? 'badge-activo' : 'badge-inactivo';

                fila.innerHTML = `
                    <td>` + usuario.id + `</td>
                    <td>` + usuario.name + ` ` + usuario.lastname + `</td>
                    <td class="username-col">` + usuario.username + `</td>
                    <td>` + usuario.email + `</td>
                    <td><span class="badge ` + claseEtiqueta + `">` + usuario.estado + `</span></td>
                    <td class="actions">
                        <button class="btn-edit" onclick="editarUsuario(` + usuario.id + `)">Editar</button>
                        <button class="btn-delete" onclick="borrarUsuario(` + usuario.id + `)">Borrar</button>
                    </td>
                `;

                cuerpoTabla.appendChild(fila);
            }
        })
        .catch(function (error) {
            console.log('Error:', error);
        });
}

var formulario = document.getElementById('userForm');
formulario.addEventListener('submit', function (evento) {
    evento.preventDefault();

    //Obtener datos del formulario 
    var datosUsuario = {
        name: document.getElementById('name').value,
        lastname: document.getElementById('lastname').value,
        username: document.getElementById('username').value,
        estado: document.getElementById('estado').value,
        email: document.getElementById('email').value,
        password: document.getElementById('password').value
    };

    var opcionesFetch = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosUsuario)
    };

    fetch(apiUrl, opcionesFetch)
        .then(function () {
            document.getElementById('userForm').reset();
            obtenerUsuarios();
        })
        .catch(function (error) {
            console.log('Error:', error);
            alert('Revise consola y el servidor.');
        });
});

//Cargar datos 
function editarUsuario(id) {
    fetch(apiUrl + '/' + id)
        .then(function (respuesta) {
            return respuesta.json();
        })
        .then(function (usuario) {
            //Llenar 
            document.getElementById('editUserId').value = id;
            document.getElementById('editName').value = usuario.name;
            document.getElementById('editLastname').value = usuario.lastname;
            document.getElementById('editUsername').value = usuario.username;
            document.getElementById('editEstado').value = usuario.estado;
            document.getElementById('editEmail').value = usuario.email;
            document.getElementById('editPassword').value = usuario.password;

            //Mostrar el formulario
            document.getElementById('editModal').style.display = 'flex';
        })
        .catch(function (error) {
            console.log('Error:', error);
        });
}

//Para cerrar el formilarip
function cerrarModal() {
    document.getElementById('editModal').style.display = 'none';
}

//Enviar el formulario 
var formularioEdicion = document.getElementById('editUserForm');
formularioEdicion.addEventListener('submit', function (evento) {
    evento.preventDefault();

    var idUsuario = document.getElementById('editUserId').value;

    var datosEditados = {
        name: document.getElementById('editName').value,
        lastname: document.getElementById('editLastname').value,
        username: document.getElementById('editUsername').value,
        estado: document.getElementById('editEstado').value,
        email: document.getElementById('editEmail').value,
        password: document.getElementById('editPassword').value
    };

    var opcionesFetch = {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosEditados)
    };

    fetch(apiUrl + '/' + idUsuario, opcionesFetch)
        .then(function () {
            cerrarModal();
            obtenerUsuarios();
        })
        .catch(function (error) {
            console.log('Error:', error);
        });
});

//Eliminar un usuario
function borrarUsuario(id) {
    if (confirm('¿Borrar este usuario?')) {
        fetch(apiUrl + '/' + id, { method: 'DELETE' })
            .then(function () {
                obtenerUsuarios();
            })
            .catch(function (error) {
                console.log('Error:', error);
            });
    }
}

obtenerUsuarios();
