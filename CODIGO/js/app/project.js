class project extends Entidad_Abstracta {

    constructor() {
        super();
        // Configuración específica de la entidad
        this.entidad = 'project';
        this.estructura = estructura_project;
        this.inicializar();
        this.manejoVal = new Dom_validations(this.validaciones, this.entidad); 
        this.test = new test_IU(this.entidad);
    }

/*
   cargar_formulario_html() {
    this.action = '';
    let formulario = `
    <label id="label_id_project" class="label_id_project">ID Project</label>
    <input type="text" id="id_project" name="id_project"></input>
    <span id="div_error_id_project"><a id="error_id_project"></a></span>
    <br>

    <label id="label_name_project" class="label_name_project">Name Project</label>
    <input type="text" id="name_project" name="name_project"></input>
    <span id="div_error_name_project"><a id="error_name_project"></a></span>
    <br>

    <label id="label_description_project" class="label_description_project">Description Project</label>
    <input type="text" id="description_project" name="description_project"></input>
    <span id="div_error_description_project"><a id="error_description_project"></a></span>
    <br>

    <label id="label_start_date_project" class="label_start_date_project">Start Date</label>
    <input type="text" id="start_date_project" name="start_date_project"></input>
    <span id="div_error_start_date_project"><a id="error_start_date_project"></a></span>
    <br>

    <label id="label_end_date_project" class="label_end_date_project">End Date</label>
    <input type="text" id="end_date_project" name="end_date_project"></input>
    <span id="div_error_end_date_project"><a id="error_end_date_project"></a></span>
    <br>

    <label id="label_status_project" class="label_status_project">Status</label>
    <select id='status_project' name='status_project' required>
        <option value='active'>Active</option>
        <option value='finished'>Finished</option>
        <option value='pending'>Pending</option>
    </select>
    <span id="div_error_status_project"><a id="error_status_project"></a></span>
    <br>

    <label id="label_bibref_project" class="label_bibref_project">Bibliography Project</label>
    <input type="text" id="bibref_project" name="bibref_project"></input>
    <span id="div_error_bibref_project"><a id="error_bibref_project"></a></span>
    <br>
    `;

    document.getElementById("IU_form").innerHTML = formulario;
}
*/
	change_value_IU(atributo, valoratributo) {
    if (atributo === 'start_date_project' || atributo === 'end_date_project') {
        if (!valoratributo) return '';
        // Si viene como objeto Date
        if (valoratributo instanceof Date) {
            const d = valoratributo.getDate().toString().padStart(2, '0');
            const m = (valoratributo.getMonth() + 1).toString().padStart(2, '0');
            const y = valoratributo.getFullYear();
            return `${d}/${m}/${y}`;
        }
        // Si viene como string YYYY-MM-DD
        if (/^\d{4}-\d{2}-\d{2}$/.test(valoratributo)) {
            const [y, m, d] = valoratributo.split('-');
            return `${d}/${m}/${y}`;
        }
        // Si viene como string DD/MM/YYYY
        if (/^\d{2}\/\d{2}\/\d{4}$/.test(valoratributo)) {
            return valoratributo;
        }
        // Si viene como string y no encaja, intenta parsear
        const fecha = new Date(valoratributo);
        if (!isNaN(fecha)) {
            const d = fecha.getDate().toString().padStart(2, '0');
            const m = (fecha.getMonth() + 1).toString().padStart(2, '0');
            const y = fecha.getFullYear();
            return `${d}/${m}/${y}`;
        }
        return valoratributo;
    }
    // ...otros atributos especiales...
    return super.change_value_IU(atributo, valoratributo);
}

check_special_START_DATE_PROJECT() {
    const startDate = document.getElementById('start_date_project').value;

    // 1. Comprobar formato
    if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(startDate)) {
    return 'start_date_project_format_KO';
}
    // 2. Comprobar fecha válida
    if (!this.esFechaValida(startDate)) {
        return 'start_date_project_valida_KO';
    }

    return true;
}


    check_special_END_DATE_PROJECT() {
    // Comprobar si la fecha de finalización es anterior a la fecha de inicio
    const startDate = document.getElementById('start_date_project').value;
    const endDate = document.getElementById('end_date_project').value;

    if (!/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(endDate)) {
    return 'end_date_project_format_KO';
}

    if (!this.esFechaValida(endDate)) {
        return 'end_date_project_valida_KO';
    }

    if (
        startDate &&
        /^\d{2}\/\d{2}\/\d{4}$/.test(startDate) &&
        this.esFechaValida(startDate)
    ) {
        const [startDay, startMonth, startYear] = startDate.split('/').map(Number);
        const [endDay, endMonth, endYear] = endDate.split('/').map(Number);

        // Convertir a objetos Date para comparar
        const start = new Date(startYear, startMonth - 1, startDay);
        const end = new Date(endYear, endMonth - 1, endDay);

        if (end < start) {
            return 'end_date_project_before_start_date_KO';
        }
    }

    return true;
}

    esFechaValida(fecha) {
    if (typeof fecha !== 'string') return false;
    fecha = fecha.trim();
    const partes = fecha.split('/');
    if (partes.length !== 3) return false;
    const [dia, mes, anio] = partes.map(Number);
    if (!Number.isInteger(dia) || !Number.isInteger(mes) || !Number.isInteger(anio)) return false;
    if (mes < 1 || mes > 12) return false;
    const diasMes = [31, (anio % 4 === 0 && (anio % 100 !== 0 || anio % 400 === 0)) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (dia < 1 || dia > diasMes[mes - 1]) return false;
    return true;
}




}



/*
	 change_value_IU(atributo, valoratributo){ // falta añadir la gestion de las fechas
         change_value_IU(atributo, valoratributo) {
        // Formateo de fechas para la IU
        if (atributo === 'start_date_project' || atributo === 'end_date_project') {
            // Ejemplo: convertir de 'YYYY-MM-DD' a 'DD/MM/YYYY' para mostrar en la IU
            if (valoratributo && typeof valoratributo === 'string' && valoratributo.includes('-')) {
                const [y, m, d] = valoratributo.split('-');
                return `${d}/${m}/${y}`;
            }
            return valoratributo;
        }

        if (atributo === 'file_project'){
            if (valoratributo === ''){
                return "no hay fichero";
            }
            let baseUrl = "http://193.147.87.202/ET2/filesuploaded/files_file_project/";
            let texto = `<a href="${baseUrl}${encodeURIComponent(valoratributo)}" target="_blank">`;
            texto += `<img src="./iconos/FILE.png" alt="Fichero"/>${valoratributo}</a>`;
            return texto;
        }
    }
            return super.change_value_IU(atributo, valoratributo);
 }*/


