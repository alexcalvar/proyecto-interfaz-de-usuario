class Validaciones_Atomicas{
   
    constructor(){}

    min_size(id, parametro, codigoError){
        if (document.getElementById(id).value.length < parametro){
            return codigoError;
        }
        return true;
    }

    max_size(id, parametro, codigoError){
        if(document.getElementById(id).value.length > parametro){
            return codigoError;
        }
        return true;
    }

    format(id, parametro, codigoError){
        let expresionregular = new RegExp(parametro);
        let valor = document.getElementById(id).value;
        if (!expresionregular.test(valor)) {
            return codigoError;
        }
        return true;
    }

    max_size_file(objfile, maxsize, codigoError){
        if (objfile.size > maxsize){
            return codigoError;
        }
        return true;
    }

    type_file(objfile, array_tipos, codigoError){
        if (!(array_tipos.includes(objfile.type))){
            return codigoError;
        }
        return true;
    }

    format_name_file(objfile, exprreg, codigoError){
        let expresionregular = new RegExp(exprreg);
        let valor = objfile.name;
        if (!expresionregular.test(valor)) {
            return codigoError;
        }
        return true;
    }

    min_size_name_file(objfile, param, codigoError){
        let valor = objfile.name;
        if (valor.length < param){
            return codigoError;
        }
        return true;
    }

    max_size_name_file(objfile, param, codigoError){
        let valor = objfile.name;
        if (valor.length > param){
            return codigoError;
        }
        return true;
    }
}


/*class Validaciones_Atomicas{
   
    constructor(){

    }

    min_size(id, parametro){
        if (document.getElementById(id).value.length < parametro){
            return false;
        }
        else{
            return true;
        }
    }

    max_size(id,parametro){
        document.getElementById(id).value.length 
        if(document.getElementById(id).value.length > parametro){
            return false;
        }
        else{
            return true;
        }
    }

    format(id, parametro){
        let expresionregular = new RegExp(parametro);
        let valor = document.getElementById(id).value;
        return expresionregular.test(valor);
    }

    max_size_file(objfile, maxsize){
		if (objfile.size > maxsize){
			return false;
		}
		return true;
	}

	type_file(objfile, array_tipos){
		if (!(array_tipos.includes(objfile.type))){
			return false;
		}
		return true;
	}

	format_name_file(objfile, exprreg){
		let expresionregular = new RegExp(exprreg);
		let valor = objfile.name;
		return expresionregular.test(valor);
	}

    min_size_name_file(objfile,param){
        let valor = objfile.name;
        if (valor.length < param){
            return false;
        }
        return true;
}
    max_size_name_file(objfile,param){
        let valor = objfile.name;
        if (valor.length > param){
            return false;
        }
        return true;
    }
}*/