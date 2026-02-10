class Dom /*extends test_IU*/ {

    constructor() {

       // super();

    }

    createForm(action, estructura, entidadInstance = null, data = {}) {
        this.entidadInstance = entidadInstance;
        // Si la entidad tiene el método cargar_formulario_html, lo usa (formulario estático)
        if (
            entidadInstance &&
            typeof entidadInstance.cargar_formulario_html === 'function'
        ) {
            entidadInstance.cargar_formulario_html(action, data);
        } else {
            // Si no, usa el método dinámico de la clase DOM
            this.cargar_formulario_dinamico(action, estructura, data);
        }

        if (action != 'ADD' && action != 'SEARCH') { //rellena los datos 
            this.load_data(data);
        }
        // Llama a la función auxiliar según la acción
        this.prepararFormulario(action, entidadInstance);
    }


    prepararFormulario(action, entidadInstance) {
        if (!entidadInstance) {
            console.error('entidadInstance es null o undefined');
            return;
        }
        // Mostrar el formulario
        document.getElementById("div_IU_form").style.display = 'block';

        //Cambiar el título del formulario
        //document.getElementById('class_contenido_titulo_form').className = 'text_contenido_titulo_form_' + entidadInstance.entidad + '_' + action;

        //Cambiar el título del formulario solo si entidadInstance existe
        if (entidadInstance && entidadInstance.entidad) {
            document.getElementById('class_contenido_titulo_form').className =
                'text_contenido_titulo_form_' + entidadInstance.entidad + '_' + action;
        }



        if (action != 'SHOWCURRENT') this.colocarBotonSubmit(action);

        // Añadir validaciones
        if (entidadInstance && entidadInstance.manejoVal) {
            entidadInstance.manejoVal.load_validations(action);
            document.getElementById("IU_form").setAttribute('onsubmit', `return validar.manejoVal.submit_test('${action}');`);
        } else {
            // Si no hay validaciones, pon un onsubmit que permita el submit
            document.getElementById("IU_form").setAttribute('onsubmit', `return validar.manejoVal.submit_test('${action}');`);
        }
        /*
        console.log('entidadInstance:', entidadInstance);
        console.log('action:', action);
        console.log('typeof entidadInstance[action]:', typeof entidadInstance[action]);
*/
        // Añadir acción al formulario
        if (entidadInstance && typeof entidadInstance[action] === 'function') {
            document.getElementById("IU_form").setAttribute('action', `javascript:validar.${action}();`);

        }

        setLang();
    }



    cargar_formulario_dinamico(action, estructura, data = {}) {
        const form = document.getElementById('IU_form');
        if (!form) {
            console.error('No se encuentra el formulario con id IU_form');
            return;
        }
        form.innerHTML = '';

        for (const attrName of estructura.attributes_list) {
            const attr = estructura.attributes[attrName];


            // Decide si mostrar el campo según la acción
            if (this.debeMostrarCampo(action, attrName)) {
                // Crear contenedor y label
                let div = document.createElement('div');
                let label = document.createElement('label');
                label.setAttribute('id', 'label_' + attrName);
                label.setAttribute('for', attrName);
                label.textContent = attrName;
                div.appendChild(label);

                // Crear el campo según el tipo y acción
                let campo = this.crearCampoPorTipo(action, attrName, attr, data);

                div.appendChild(campo);

                // Elementos de error
                let errorSpan = document.createElement('span');
                errorSpan.id = 'div_error_' + attrName;
                let errorA = document.createElement('a');
                errorA.id = 'error_' + attrName;
                errorSpan.appendChild(errorA);
                div.appendChild(errorSpan);

                form.appendChild(div);
            }


        }
    }



    debeMostrarCampo(action, attrName) {
    // no mostrar el campo id en ADD, lo asigna el back
    if (action === 'ADD' && attrName === 'id_' + this.entidad) return false;

    // Mostrar ambos campos en EDIT: file_project (readonly) y nuevo_file_project (para subir)
    if (action === 'EDIT' && attrName === 'file_' + this.entidad) return true;
    if (action === 'EDIT' && attrName === 'nuevo_file_' + this.entidad) return true;

    // Mostrar solo el campo de subida en ADD
    if (action === 'ADD' && attrName === 'file_' + this.entidad) return false;
    if (action === 'ADD' && attrName === 'nuevo_file_' + this.entidad) return true;

    // Mostrar solo el campo de visualización en SHOWCURRENT y DELETE
    if ((action === 'SHOWCURRENT' || action === 'DELETE') && attrName === 'nuevo_file_' + this.entidad) return false;
    if ((action === 'SHOWCURRENT' || action === 'DELETE') && attrName === 'file_' + this.entidad) return true;

    // En SEARCH puedes decidir si buscas por nombre de archivo (como texto)
    if (action === 'SEARCH' && attrName === 'nuevo_file_' + this.entidad) return false;
    if (action === 'SEARCH' && attrName === 'file_' + this.entidad) return true;

    return true;
}

crearCampoPorTipo(action, attrName, attr, data) {
    const html = attr.html || {};
    const isPK = attr.is_pk || false;
    const isNotNull = attr.is_not_null || false;
    let readOnly = false;

    // Determina si el campo debe ser solo lectura
    if ((action === 'ADD' || action === 'EDIT') && isPK) readOnly = true;
    if (action === 'DELETE' || action === 'SHOWCURRENT') readOnly = true;

    let campo = null;

    // Mostrar el archivo como HTML especial en SHOWCURRENT o DELETE
    if (
        (action === 'SHOWCURRENT' || action === 'DELETE') &&
        attrName.startsWith('file_')
    ) {
        campo = document.createElement('span');
        campo.innerHTML = this.change_value_IU(attrName, data[attrName]);
        return campo;
    }

    // En SEARCH, los campos de archivo se muestran como input text para buscar por nombre
    if (
        action === 'SEARCH' &&
        (attrName.startsWith('file_') || attrName.startsWith('nuevo_file_'))
    ) {
        campo = document.createElement('input');
        campo.type = 'text';
        campo.id = attrName;
        campo.name = attrName;
        campo.placeholder = 'Nombre del archivo';
        if (data[attrName] !== undefined) campo.value = data[attrName];
        return campo;
    }

    if (html.tag === 'select') {
        campo = document.createElement('select');
        campo.id = attrName;
        campo.name = attrName;
        // Añadir opción "Cualquiera" solo en SEARCH
        if (action === 'SEARCH') {
            let optionCualquiera = document.createElement('option');
            optionCualquiera.value = '';
            optionCualquiera.textContent = 'Cualquiera';
            campo.appendChild(optionCualquiera);
        }
        if (isNotNull && action !== 'SEARCH' && action !== 'DELETE') campo.required = true;
        if (html.options) {
            for (const opt of html.options) {
                let option = document.createElement('option');
                option.value = opt.value !== undefined ? opt.value : opt;
                option.textContent = opt.label !== undefined ? opt.label : opt;
                if (data[attrName] && data[attrName] === option.value) option.selected = true;
                campo.appendChild(option);
            }
        }
        if (readOnly) campo.disabled = true;
    } else if (html.tag === 'input') {
        campo = document.createElement('input');
        campo.id = attrName;
        campo.name = attrName;
        campo.type = html.type || 'text';
        if (html.placeholder) campo.placeholder = html.placeholder; // <-- Añade esto

        // Solo lectura y valores
        // Quitar required en SEARCH y en EDIT para archivos
        if (
            isNotNull &&
            action !== 'SEARCH' &&
            action !== 'DELETE' &&
            !(action === 'EDIT' && campo.type === 'file') && // <-- NO required en EDIT para archivos
            campo.type !== 'file'
        ) {
            campo.required = true;
        }

        

        if (readOnly || html.readonly) campo.readOnly = true;
        //if (campo.type !== 'file' && data[attrName] !== undefined) campo.value = data[attrName];
        if (campo.type !== 'file' && data[attrName] !== undefined) {
    campo.value = (typeof this.entidadInstance?.change_value_IU === 'function')
        ? this.entidadInstance.change_value_IU(attrName, data[attrName])
        : data[attrName];
}
        if (campo.type === 'file' && readOnly) campo.disabled = true;
    } else {
        return null;
    }

    return campo;
}
    mostrar_error_campo(id, codigoerror) {
        const errorDiv = document.getElementById('div_error_' + id);
        const campo = document.getElementById(id);
        if (!errorDiv || !campo) return; // Evita el error si no existe
        errorDiv.style.display = 'inline';
        errorDiv.innerHTML = codigoerror;
        errorDiv.className = codigoerror;
        campo.className = 'errorcampo';
        const submitBtn = document.getElementById('submit_button');
        if (submitBtn) submitBtn.focus();
        setLang();
    }



    mostrar_exito_campo(id) {
        const errorDiv = document.getElementById('div_error_' + id);
        const campo = document.getElementById(id);
        if (!errorDiv || !campo) return;
        errorDiv.style.display = 'none';
        errorDiv.innerHTML = '';
        campo.className = 'exitocampo';
    }

    limpiarFormulario() {
    const form = document.getElementById('IU_form');
    if (!form) return;
    for (let element of form.elements) {
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            if (element.type === 'checkbox' || element.type === 'radio') {
                element.checked = false;
            } else if (element.type === 'file') {
                element.value = '';
            } else {
                element.value = '';
            }
        } else if (element.tagName === 'SELECT') {
            element.selectedIndex = -1; // Deja el select sin ninguna opción seleccionada
        }
    }
}

    modificarcolumnasamostrar(atributo) {


        let nuevascolumnas = Array();
        if (this.estructura.columnas_visibles_tabla.includes(atributo)) {
            for (let i = 0; i < this.estructura.columnas_visibles_tabla.length; i++) {
                if (this.estructura.columnas_visibles_tabla[i] == atributo) { }
                else {
                    nuevascolumnas.push(this.estructura.columnas_visibles_tabla[i]);
                }
            }
            this.estructura.columnas_visibles_tabla = nuevascolumnas;
        }
        else {
            this.estructura.columnas_visibles_tabla.push(atributo);
        }
        // Si el atributo no está en las columnas a mostrar, lo añade
        this.crearTablaDatos();


    }

    mostrarocultarcolumnas() {

        for (let columna of this.atributos) {
            if (this.estructura.columnas_visibles_tabla.includes(columna)) { }
            else {
                //document.querySelector("th[class='"+columna+" tabla-th-"+columna+"']").style.display = 'none';
                document.querySelector("th[class='" + columna + "']").style.display = 'none';
                let arraytds = document.querySelectorAll("td[class='tabla-td-" + columna + "']");
                for (let i = 0; i < arraytds.length; i++) {
                    arraytds[i].style.display = 'none';
                }
            }
        }


    }

    construirSelect() {

        document.getElementById("seleccioncolumnas").innerHTML = '';

        let optionselect = '';
        for (let atributo of this.atributos) {
            optionselect = document.createElement('option');
            optionselect.className = atributo;
            optionselect.innerHTML = atributo;
            optionselect.setAttribute("onclick", "validar.modificarcolumnasamostrar('" + atributo + "');");
            if (this.estructura.columnas_visibles_tabla.includes(atributo)) {
                optionselect.selected = true;
            }
            document.getElementById("seleccioncolumnas").append(optionselect);
        }
        setLang();
    }

    hacertabla() {

        // titulos

        document.getElementById("text_title_page").className = "text_titulo_page_" + this.entidad;
        document.getElementById('title_page').style.display = 'block';

        if (this.datos == "") {

            document.getElementById("id_tabla_datos").style.display = 'block';
            document.getElementById('titulostablacabecera').innerHTML = '';
            document.getElementById('muestradatostabla').innerHTML = '';
            document.getElementById('muestradatostabla').className = 'RECORDSET_VACIO';

        }
        else {

            var textolineatitulos = '<tr>';

            for (let atributo of this.atributos) {

                textolineatitulos += '<th class="' + atributo + '">' + atributo + '</th>';

            }

            textolineatitulos += '<th colspan="3"></th>';

            textolineatitulos += '</tr>';

            let cabecera = document.getElementById("titulostablacabecera");
            cabecera.innerHTML = textolineatitulos;

            // filas

            var textolineadatos = '';

            for (let i = 0; i < this.datos.length; i++) {

                textolineadatos += '<tr style="background-color:grey;">';

                for (let clave in this.datos[i]) {

                   if (this.estructura.datos_especiales_tabla.includes(clave)) {
    // Usa el método de la entidad si existe, si no el de DOM
    let valorcolumna = (typeof this.entidadInstance?.change_value_IU === 'function')
        ? this.entidadInstance.change_value_IU(clave, this.datos[i][clave])
        : this.change_value_IU(clave, this.datos[i][clave]);
    textolineadatos += '<td class="tabla-td-' + clave + '">' + valorcolumna + '</td>';
}
                    else {
                        // limpieza codigo no deseado incrustado html y script
                        let san = (obj) => {
                            let value = obj?.toString() || '';
                            let sanitizedObj = value.replace(/[&<>"'`]/g, function (match) {
                                switch (match) {
                                    case '&': return '&amp;';
                                    case '<': return '&lt;';
                                    case '>': return '&gt;';
                                    case '"': return '&quot;';
                                    case "'": return '&#039;';
                                    case '`': return '&#x60;';
                                }
                            });
                            return sanitizedObj;
                        }
                        let valorE = san(this.datos[i][clave]);
                        textolineadatos += '<td class="tabla-td-' + clave + '">' + valorE + '</td>';
                    }

                }

                // crear los td para cada boton de llamada a funcion de formulario de accion (EDIT, DELETE O SHOWCURRENT)

                let lineaedit = this.crearboton(this.entidad, 'EDIT', JSON.stringify(this.datos[i]));
                let lineadelete = this.crearboton(this.entidad, 'DELETE', JSON.stringify(this.datos[i]));
                let lineashowcurrent = this.crearboton(this.entidad, 'SHOWCURRENT', JSON.stringify(this.datos[i]));

                textolineadatos += lineaedit + lineadelete + lineashowcurrent;

                textolineadatos += '</tr>';

            }

            let cuerpo = document.getElementById('muestradatostabla');
            cuerpo.innerHTML = textolineadatos;
        }

        setLang();

    }


    crearboton(entidad, accion, parametros) {
        let columna = document.createElement('td');
        let opcion = document.createElement('img');
        opcion.src = "./iconos/" + accion + '.png';
        //let textoonclick = "validar.createForm('" + accion + "', estructura_" + entidad + ", validar.entidadInstance, " + parametros + ");";
        let textoonclick = "validar.createForm('" + accion + "', estructura_" + entidad + ", validar, " + parametros + ");";
        opcion.setAttribute('onclick', textoonclick);
        columna.appendChild(opcion);
        return columna.outerHTML;

    }

    colocarBotonSubmit(action) {

        let divboton = document.createElement('div');
        divboton.id = 'div_boton';
        document.getElementById('IU_form').appendChild(divboton);
        let boton = document.createElement('button');
        boton.id = 'submit_button'; boton.type = 'submit';
        let img = document.createElement('img');
        img.src = `./iconos/${action}.png`; boton.appendChild(img);
        divboton.appendChild(boton);
    }


    cerrar_formulario() {

        document.getElementById("IU_form").innerHTML = '';
        document.getElementById("IU_form").setAttribute('onsubmit', "");
        document.getElementById("IU_form").setAttribute('action', "");
        document.getElementById("div_IU_form").style.display = 'none';

    }

    cerrar_test() {

        document.getElementById('div_IU_test').style.display = 'none'; //Para ocultarlo
        //Para limpiarlo
        document.getElementById('resultadodef').innerHTML = '';///////////////////
        document.getElementById('tablaresultadostest').innerHTML = '';
        document.getElementById('resultadoprueba').innerHTML = '';//////////
        document.getElementById('tablaresultadosprueba').innerHTML = '';
        document.getElementById('resultadotest').innerHTML = '';
        document.getElementById('salidaresultadosprueba').innerHTML = '';

    }

    cerrar_tabla() {

        document.getElementById("titulostablacabecera").innerHTML = '';
        document.getElementById("muestradatostabla").innerHTML = '';
        document.getElementById("id_tabla_datos").style.display = 'none';
        document.getElementById("title_page").style.display = 'none';

        this.ocultar_boton_test();
        this.cerrar_test();

    }

    ocultar_boton_test() {
        document.getElementById('botonTEST').style.display = 'none';
    }

    mostrar_boton_test() {
        document.getElementById('botonTEST').style.display = 'inline';
    }

    abrirModalError(errorMsg) {
        document.getElementById('error_action_modal').style.display = 'block';
        document.getElementById('modal_action_overlay').style.display = 'block';
        document.getElementById('error_action_msg').className = errorMsg;
        setLang();
    }

    cerrarModalError() {
        document.getElementById('error_action_modal').style.display = 'none';
        document.getElementById('modal_action_overlay').style.display = 'none';
        //document.getElementById('error_action_msg').removeAttribute('class');
    }
    // Mostrar el modal
    mostrarModal() {
        const modal = document.getElementById('modalResultados');
        modal.style.display = 'block'; // Mostrar el modal
    }

    // Cerrar el modal
    cerrarModal() {
        const modal = document.getElementById('modalResultados');
        modal.style.display = 'none'; // Ocultar el modal
    }


    load_data(contenido) {
        const elementosFormulario = document.forms['IU_form'].elements;

        for (let elemento of elementosFormulario) {
            const esArchivo = document.getElementById(elemento.id).type === 'file';
            if (!esArchivo) {
                document.getElementById(elemento.id).value = contenido[elemento.id] || '';
            }
        }
    }


    /*
        ponerNoActivo() {
            const elementosFormulario = document.forms['IU_form'].elements;
            for (let elemento of elementosFormulario) {
                document.getElementById(elemento.id).setAttribute('readonly', true);
            }
        }
            */
}

