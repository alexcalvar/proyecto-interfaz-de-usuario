class analysis_preparation extends Entidad_Abstracta {
    constructor() {
        super();
        // Configuración específica de la entidad
        this.entidad = 'analysis_preparation';
        this.estructura = estructura_analysis_preparation;
        this.inicializar();
        this.manejoVal = new Dom_validations(this.validaciones, this.entidad); 
        this.test = new test_IU(this.entidad);
    }
/*
cargar_formulario_html() {
    this.action = '';
    let formulario = `
    <label id="label_id_analysis_prep" class="label_id_analysis_prep">ID Analysis Preparation</label>
    <input type="text" id="id_analysis_prep" name="id_analysis_prep"></input>
    <span id="div_error_id_analysis_prep"><a id="error_id_analysis_prep"></a></span>
    <br>

    <label id="label_name_analysis_prep" class="label_name_analysis_prep">Name Analysis Preparation</label>
    <input type="text" id="name_analysis_prep" name="name_analysis_prep"></input>
    <span id="div_error_name_analysis_prep"><a id="error_name_analysis_prep"></a></span>
    <br>

    <label id="label_description_analysis_prep" class="label_description_analysis_prep">Description</label>
    <input type="text" id="description_analysis_prep" name="description_analysis_prep"></input>
    <span id="div_error_description_analysis_prep"><a id="error_description_analysis_prep"></a></span>
    <br>

    <label id="label_type_analysis_prep" class="label_type_analysis_prep">Type</label>
    <select id='type_analysis_prep' name='type_analysis_prep' required>
        <option value='physical'>Physical</option>
        <option value='chemical'>Chemical</option>
        <option value='biological'>Biological</option>
    </select>
    <span id="div_error_type_analysis_prep"><a id="error_type_analysis_prep"></a></span>
    <br>

    <label id="label_bibref_analysis_prep" class="label_bibref_analysis_prep">Bibliography</label>
    <input type="text" id="bibref_analysis_prep" name="bibref_analysis_prep"></input>
    <span id="div_error_bibref_analysis_prep"><a id="error_bibref_analysis_prep"></a></span>
    <br>

    <label id="label_file_analysis_prep" class="label_file_analysis_prep">Archivo</label>
    <input type="text" id="file_analysis_prep" name="file_analysis_prep" readonly="true"></input>
    <span id="div_error_file_analysis_prep"><a id="error_file_analysis_prep"></a></span>
    <a id="link_file_analysis_prep" href="http://193.147.87.202/ET2/filesuploaded/files_file_analysis_prep/"><img src="./iconos/FILE.png" /></a>
    <label id="label_nuevo_file_analysis_prep" class="label_nuevo_file_analysis_prep">Nuevo Archivo</label>
    <input type="file" id="nuevo_file_analysis_prep" name="nuevo_file_analysis_prep"></input>
    <span id="div_error_nuevo_file_analysis_prep"><a id="error_nuevo_file_analysis_prep"></a></span>
    <br>
    `;

    document.getElementById("IU_form").innerHTML = formulario;
}
*/
    change_value_IU(atributo, valoratributo){

		if (atributo == 'file_analysis_preparation'){

			if (valoratributo == ''){
				return "no hay fichero";
			}
			let baseUrl = "http://193.147.87.202/ET2/filesuploaded/files_file_analysis_preparation/";
            let texto = `<a href="${baseUrl}${encodeURIComponent(valoratributo)}" target="_blank">`;
            texto += `<img src="./iconos/FILE.png" alt="Fichero"/>${valoratributo}</a>`;
            return texto;
        }   

	}
}