class Entidad_Abstracta extends Dom {

	constructor() {
		super();
	}

	inicializar() {

		if (eval(this.estructura.datos_especiales_tabla)) { }
		else {
			this.estructura.datos_especiales_tabla = Array();
		}

		this.access_functions = new ExternalAccess();
		this.validaciones = new Validaciones_Atomicas();
		this.test=new test_IU(this);
		this.cerrar_test()
		this.SEARCH();


	}




	crearTablaDatos() {

		document.getElementById("id_tabla_datos").style.display = 'block';

		//construir tabla
		this.hacertabla();
		//construir select
		this.construirSelect();

		//ocultar segun columnasamostrar
		if (this.datos != "") { this.mostrarocultarcolumnas() };

	}



	cambiacolumnastabla(atributo) {

		document.querySelector("th[class='" + atributo + "']").style.display = 'none';

	}

	change_value_IU(atributo, valor) {
		return valor;
	}

	


	async SEARCH() {

		await this.access_functions.back_request('IU_form', this.entidad, 'SEARCH')
			.then((respuesta) => {

				//limpiar el formulario
				this.limpiarFormulario();
				//quito los class de la muestra de filas
				document.getElementById('muestradatostabla').removeAttribute('class');

				//poner el div del formulario no visible
				document.getElementById("div_IU_form").style.display = 'none';

				this.datos = respuesta['resource'];
				this.atributos = Object.keys(respuesta['criteriosbusqueda']);

				this.crearTablaDatos();

				setLang();

			});

	}


	async ADD() {

		await this.access_functions.back_request('IU_form', this.entidad, 'ADD')
			.then((respuesta) => {

				if (respuesta['ok']) {

					//limpiar el formulario
					this.limpiarFormulario();

					//poner el div del formulario no visible
					document.getElementById("div_IU_form").style.display = 'none';

					this.SEARCH();

				}
				else {

					// mostrar mensaje error action
					// alert('error : '+respuesta['code']);

					// Usando modal
					this.abrirModalError(respuesta['code']);
				}

			});

	}

	async DELETE() {

		await this.access_functions.back_request('IU_form', this.entidad, 'DELETE')
			.then((respuesta) => {

				if (respuesta['ok']) {

					//limpiar el formulario
					this.limpiarFormulario();

					//poner el div del formulario no visible
					document.getElementById("div_IU_form").style.display = 'none';

					this.SEARCH();
				}
				else {

					// mostrar mensaje error action
					// alert('error : '+respuesta['code']);

					// Usando modal
					this.abrirModalError(respuesta['code']);
				}

			});

	}

	async EDIT() {

		await this.access_functions.back_request('IU_form', this.entidad, 'EDIT')
			.then((respuesta) => {

				if (respuesta['ok']) {

					//limpiar el formulario
					this.limpiarFormulario();

					//poner el div del formulario no visible
					document.getElementById("div_IU_form").style.display = 'none';

					this.SEARCH();

				}
				else {

					// mostrar mensaje error action
					// alert('error : '+respuesta['code']);

					// Usando modal
					this.abrirModalError(respuesta['code']);
				}

			});

	}

	
}