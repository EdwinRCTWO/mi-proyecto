let ultimoId = 0;
let atencionId = null;
let intervaloMensajes = null;
let atencionCerrada = false;

function initChat(id, ultimo) {
    atencionId = id;   
    ultimoId = ultimo;
    if (atencionId) {
        obtenerMensajes();
        intervaloMensajes = setInterval(obtenerMensajes, 3000);
    }
}

function enviarMensaje() {
    const input = document.getElementById('input-mensaje');
    const fileInput = document.getElementById('input-archivo');
    
    if (!input) {
        console.error('No se encontró #input-mensaje');
        return;
    }

    const texto = input.value.trim();
    const archivo = fileInput ? fileInput.files[0] : null;

    // Debe haber texto o archivo
    if (!texto && !archivo) return;

    // Si hay archivo, usar FormData
    if (archivo) {
        const formData = new FormData();
        formData.append('atencion_id', atencionId || 'null');
        if (texto) formData.append('mensaje', texto);
        formData.append('archivo', archivo);

        fetch('/api/enviar-mensaje', {
            method: 'POST',
            body: formData
        })
        .then(res => res.json())
        .then(data => {
            if (data.atencion_id && !atencionId) {
                atencionId = data.atencion_id;
                if (!intervaloMensajes) {
                    intervaloMensajes = setInterval(obtenerMensajes, 3000);
                }
            }
            agregarMensaje(data, true);
            input.value = '';
            if (fileInput) fileInput.value = '';
        })
        .catch(e => console.error('Error al enviar:', e));
    } else {
        // Solo texto, usar JSON
        fetch('/api/enviar-mensaje', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
                atencion_id: atencionId || null,
                mensaje: texto
            })
        })
        .then(res => res.json())
        .then(data => {
            if (data.atencion_id && !atencionId) {
                atencionId = data.atencion_id;
                if (!intervaloMensajes) {
                    intervaloMensajes = setInterval(obtenerMensajes, 3000);
                }
            }
            agregarMensaje(data, true);
            input.value = '';
        })
        .catch(e => console.error('Error al enviar:', e));
    }
}

function obtenerMensajes() {
    if (!atencionId || atencionCerrada) return;

    fetch(`/api/obtener-mensajes/${atencionId}?ultimo_id=${ultimoId}`)
        .then(res => res.json())
        .then(data => {
            if (data.estado === 'cerrada') {
                mostrarAtencionCerrada();
                return;
            }
            if (data.mensajes) {
                data.mensajes.forEach(m => agregarMensaje(m, false));
            }
        })
        .catch(e => console.error('Error al obtener mensajes:', e));
}

function mostrarAtencionCerrada() {
    atencionCerrada = true;
    if (intervaloMensajes) {
        clearInterval(intervaloMensajes);
        intervaloMensajes = null;
    }
    
    const inputContainer = document.querySelector('.chat-input');
    if (inputContainer) {
        inputContainer.innerHTML = `
            <div style="text-align: center; padding: 20px; color: #666; width: 100%;">
                <p style="font-size: 16px; margin-bottom: 15px;">Esta atencion ha sido cerrada.</p>
                <a href="/" style="display: inline-block; padding: 10px 20px; background: #000; color: #fff; text-decoration: none; border-radius: 8px;">Iniciar nueva conversacion</a>
            </div>
        `;
    }
    
    const cont = document.getElementById('mensajes');
    if (cont) {
        const aviso = document.createElement('div');
        aviso.className = 'mensaje-sistema';
        aviso.style.cssText = 'text-align: center; padding: 15px; color: #666; background: #f5f5f5; border-radius: 8px; margin: 10px 0;';
        aviso.innerHTML = '<strong>Atencion cerrada</strong><br>El encargado ha finalizado esta conversacion.';
        cont.appendChild(aviso);
        cont.scrollTop = cont.scrollHeight;
    }
}

function agregarMensaje(mensaje, esMensajePropio) {
    const cont = document.getElementById('mensajes');
    if (!cont) return;

    const div = document.createElement('div');
    
    let clase;
    if (esMensajePropio) {
        clase = 'enviado';
    } else {
        if (typeof soyEncargado !== 'undefined' && soyEncargado) {
            clase = mensaje.es_encargado ? 'enviado' : 'recibido';
        } else {
            clase = mensaje.es_encargado ? 'recibido' : 'enviado';
        }
    }
    
    div.className = 'mensaje ' + clase;
    div.setAttribute('data-id', mensaje.id);

    const contenido = document.createElement('div');
    contenido.className = 'mensaje-contenido';
    
    let html = '';
    
    // Texto del mensaje
    if (mensaje.mensaje) {
        html += `<p>${escapeHTML(mensaje.mensaje)}</p>`;
    }
    
    // Archivo adjunto
    if (mensaje.archivo) {
        const extension = mensaje.archivo.split('.').pop().toLowerCase();
        const esImagen = ['png', 'jpg', 'jpeg', 'gif'].includes(extension);
        
        if (esImagen) {
            html += `
                <div class="archivo-adjunto">
                    <a href="/descargar/${mensaje.archivo}" target="_blank">
                        <img src="/static/uploads/${mensaje.archivo}" alt="Imagen" style="max-width: 200px; border-radius: 8px; margin-top: 8px;">
                    </a>
                </div>
            `;
        } else {
            const icono = extension === 'pdf' ? '📄' : '📦';
            html += `
                <div class="archivo-adjunto" style="margin-top: 8px;">
                    <a href="/descargar/${mensaje.archivo}" download style="display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; background: rgba(0,0,0,0.05); border-radius: 6px; text-decoration: none; color: inherit;">
                        <span style="font-size: 20px;">${icono}</span>
                        <span style="font-size: 13px;">${mensaje.archivo}</span>
                    </a>
                </div>
            `;
        }
    }
    
    html += `<span class="hora">${mensaje.fecha}</span>`;
    
    contenido.innerHTML = html;
    div.appendChild(contenido);
    cont.appendChild(div);
    cont.scrollTop = cont.scrollHeight;

    ultimoId = mensaje.id;
}

function escapeHTML(str) {
    if (!str) return '';
    return str.replace(/[&<>"']/g, c => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
}

// Previsualizar archivo seleccionado
function previsualizarArchivo() {
    const fileInput = document.getElementById('input-archivo');
    const preview = document.getElementById('preview-archivo');
    
    if (!fileInput || !preview) return;
    
    const file = fileInput.files[0];
    if (file) {
        preview.textContent = `📎 ${file.name}`;
        preview.style.display = 'block';
    } else {
        preview.style.display = 'none';
    }
}