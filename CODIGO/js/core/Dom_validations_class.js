class Dom_validations extends Dom {
    constructor(validaciones, entidad) {
        super();
        this.validaciones = validaciones;
        this.entidad = entidad;
       // this.entidadObj = entidadObj;
        window.comprobarCampo = this.comprobarCampo.bind(this); 
    }

    getDefinicionesValidaciones(action) {
        let definiciones;

        definiciones = eval(`estructura_${this.entidad}.attributes`); 

        if (!definiciones) {
            console.warn(`No se encontraron definiciones para la entidad: ${this.entidad}, acción: ${action}`);
        }

        return definiciones;
    }

    load_validations(action) {
        const elementos = document.forms['IU_form'].elements;
        for (let elemento of elementos) {
            const tipoElemento = document.getElementById(elemento.id).type;
            const etiqueta = document.getElementById(elemento.id).tagName;
            const evento = (etiqueta === 'INPUT' && tipoElemento !== 'file') ? 'onblur' : 'onchange';
            const funcionValidacion = () => {
                this.comprobarCampo(elemento.id, action);
            };
            document.getElementById(elemento.id).addEventListener(evento, funcionValidacion);
        }
    }


    comprobarCampo(campo, action) {
        const definiciones = this.getDefinicionesValidaciones(action);

        

        if (!definiciones) {
            console.warn(`No se pueden comprobar validaciones porque no existen definiciones para la acción: ${action}`);
            return true;
        }

        const reglasCampo = definiciones[campo]?.validation_rules?.[action];

        if (!reglasCampo) {
            console.warn(`No hay reglas de validación para el campo: ${campo} y acción: ${action}`);
            return true;
        }

        let resultadoGlobal = true;

        for (const [tipo, [valor, mensaje]] of Object.entries(reglasCampo)) {
            //console.log(`Validando ${campo} con tipo: ${tipo}, valor: ${valor}, mensaje: ${mensaje}`);
            let resultado = false;

            switch (tipo) {
                case 'min_size':
                    resultado = this.validaciones.min_size(campo, valor, mensaje);
                    break;
                case 'max_size':
                    resultado = this.validaciones.max_size(campo, valor, mensaje);
                    break;
                case 'reg_exp': {
                    const inputElem = document.getElementById(campo);
                    if (inputElem && inputElem.type === 'file' && inputElem.files.length > 0) {
                        const nombreArchivo = inputElem.files[0].name;
                        const regex = new RegExp(valor);
                        resultado = regex.test(nombreArchivo) ? true : mensaje;
                    } else {
                        resultado = this.validaciones.format(campo, valor, mensaje);
                    }
                    break;
                }
                case 'type_file': {
                    const mifichero = document.getElementById(campo)?.files[0];
                    resultado = mifichero ? this.validaciones.type_file(mifichero, valor, mensaje) : mensaje;
                    break;
                }
                case 'max_size_file': {
                    const mifichero = document.getElementById(campo)?.files[0];
                    resultado = mifichero ? this.validaciones.max_size_file(mifichero, valor, mensaje) : mensaje;
                    break;
                }
                default:
                    resultado = true;
            }

            if (resultado !== true) {
                this.mostrar_error_campo(campo, mensaje);
                resultadoGlobal = resultado;
                break; // Para devolver el primer error encontrado
            }

            const valorCampo = document.getElementById(campo)?.value;
            const resultadoEspecial = this.check_special_tests(campo, valorCampo);
            if (resultadoEspecial !== true) {
                this.mostrar_error_campo(campo, resultadoEspecial);
                resultadoGlobal = resultadoEspecial;
                break;
            }
        }

        if (resultadoGlobal === true) {
            this.mostrar_exito_campo(campo);
        }

        return resultadoGlobal;
    }

    submit_test(action) {
        //console.log(`Validando formulario para la acción: ${action}`);

        if (action === 'DELETE') return true; // No validar nada en DELETE
        const definiciones = this.getDefinicionesValidaciones(action);

        if (!definiciones) {
            console.error(`No se encontraron definiciones de validaciones.`);
            return false;
        }

        // Solo valida los campos que tengan reglas para la acción y existen en el DOM
        const resultados = Object.keys(definiciones).map(campo => {
            const reglasCampo = definiciones[campo]?.validation_rules?.[action];
            // Solo valida si el campo existe en el formulario
            if (!reglasCampo || !document.getElementById(campo)) return true;
            return this.comprobarCampo(campo, action);
        });
        //console.log(`Resultados de validación: ${resultados}`);
        return resultados.every(res => res === true);
    }

    check_special_tests(atributo, valor) {
        const nombreMetodo = `check_special_${atributo.toUpperCase()}`;
        if (this.entidadObj && typeof this.entidadObj[nombreMetodo] === 'function') {
            return this.entidadObj[nombreMetodo](valor);
        }
        return true;
    }
}

