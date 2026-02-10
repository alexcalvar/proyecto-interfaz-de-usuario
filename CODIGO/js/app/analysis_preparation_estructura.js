const estructura_analysis_preparation = {
    attributes_list: [
        'id_analysis_preparation',
        'name_analysis_preparation',
        'description_analysis_preparation',
        'bib_analysis_preparation',
        'file_analysis_preparation',
        'nuevo_file_analysis_preparation',
    ],
    columnas_visibles_tabla: [
        'id_analysis_preparation',
        'name_analysis_preparation',
        'description_analysis_preparation',
        'bib_analysis_preparation',
        'file_analysis_preparation'
    ],
    datos_especiales_tabla: ['file_analysis_preparation', 'nuevo_file_analysis_preparation'],

    attributes: {
        id_analysis_preparation: {
            html: {
                tag: 'input',
                type: 'number',
            },
            is_pk: true,
            is_not_null: true,
            component_visible_size: 9,
            validation_rules: {
                ADD: {
                    min_size: [1, 'id_analysis_preparation_min_size_KO'],
                    max_size: [11, 'id_analysis_preparation_max_size_KO'],
                    reg_exp: ['^[0-9]+$', 'id_analysis_preparation_format_KO'],
                },
                EDIT: {
                    min_size: [1, 'id_analysis_preparation_min_size_KO'],
                    max_size: [11, 'id_analysis_preparation_max_size_KO'],
                    reg_exp: ['^[0-9]+$', 'id_analysis_preparation_format_KO'],
                },
                SEARCH: {
                    max_size: [11, 'id_analysis_preparation_max_size_KO'],
                    reg_exp: ['^$|^[0-9]+$', 'id_analysis_preparation_format_KO'], // Permite vacío o números
                }
            }
    },
    name_analysis_preparation: {
        html: { 
            tag: 'input',
            type: 'text',   
        },
        is_not_null: true,
        validation_rules: {
            ADD: {
                min_size: [8, 'name_analysis_preparation_min_size_KO'],
                max_size: [100, 'name_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'name_analysis_preparation_format_KO'],
            },
            EDIT: {
                min_size: [8, 'name_analysis_preparation_min_size_KO'],
                max_size: [100, 'name_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'name_analysis_preparation_format_KO'],
            },
            SEARCH: {
                max_size: [100, 'name_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'name_analysis_preparation_format_KO'],
            }
        }
    },
    description_analysis_preparation: {
        html: {
            tag: 'input',
            type: 'text',
        },
        is_not_null: true,
        validation_rules: {
            ADD: {
                min_size: [80, 'description_analysis_preparation_min_size_KO'],
                max_size: [5000, 'description_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'description_analysis_preparation_format_KO'],
            },
            EDIT: {
                min_size: [80, 'description_analysis_preparation_min_size_KO'],
                max_size: [5000, 'description_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'description_analysis_preparation_format_KO'],
            },
            SEARCH: {
                max_size: [5000, 'description_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-z\\s]*$', 'description_analysis_preparation_format_KO'],
            }
        }
    },
    bib_analysis_preparation: {
        html: {
            tag: 'input',
            type: 'text',
        },
        is_not_null: true,
        validation_rules: {
            ADD: {
                min_size: [6, 'bib_analysis_preparation_min_size_KO'],
                max_size: [200, 'bib_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-zÀ-ÿñÑ\\s.,;:!¡¿?\"\'\\-]*$', 'bib_analysis_preparation_format_KO'],
            },
            EDIT: {
                min_size: [6, 'bib_analysis_preparation_min_size_KO'],
                max_size: [200, 'bib_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-zÀ-ÿñÑ\\s.,;:!¡¿?\"\'\\-]*$', 'bib_analysis_preparation_format_KO'],
            },
            SEARCH: {
                max_size: [200, 'bib_analysis_preparation_max_size_KO'],
                reg_exp: ['^[A-Za-zÀ-ÿñÑ\\s.,;:!¡¿?\"\'\\-]*$', 'bib_analysis_preparation_format_KO'],
            }
        }
    },
    file_analysis_preparation: {
        html: {
            tag: 'input',
            type: 'text', // Cambiar a tipo texto porque no es editable en DELETE
        },
        is_not_null: false, 
        component_visible_size: 20,
        validation_rules: {
            ADD: {
                max_size: [100, 'file_analysis_preparation_name_max_size_KO'],
                reg_exp: ['^[A-Za-z]+\\.(pdf|doc|docx)$', 'file_analysis_preparation_name_format_KO'],
            },
            EDIT: {
                max_size: [100, 'file_analysis_preparation_name_max_size_KO'],
                reg_exp: ['^[A-Za-z]+\\.(pdf|doc|docx)$', 'file_analysis_preparation_name_format_KO'],
            },
            SEARCH: {
                max_size: [100, 'file_analysis_preparation_name_max_size_KO'],
                reg_exp: ['^$|^[A-Za-z]+\\.(pdf|doc|docx)$', 'file_analysis_preparation_name_format_KO'], // Permite vacío o nombre de archivo
            }
        }
    },
    nuevo_file_analysis_preparation: {
        html: {
            tag: 'input',
            type: 'file',
        },
        is_not_null: false, 
        component_visible_size: 9,
        validation_rules: {
            ADD: {
                min_size: [7, 'nuevo_file_analysis_preparation_name_min_size_KO'],
                max_size: [100, 'nuevo_file_analysis_preparation_name_max_size_KO'],
                type_file: [Array( 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
), 'nuevo_file_analysis_preparation_file_type_KO'],
                max_size_file: [2000000, 'nuevo_file_analysis_preparation_max_size_file_KO'],
                reg_exp: ['^[A-Za-z]+\\.(pdf|doc|docx)$', 'nuevo_file_analysis_preparation_name_format_KO'],
            },
            EDIT: {
                min_size: [7, 'nuevo_file_analysis_preparation_name_min_size_KO'],
                max_size: [100, 'nuevo_file_analysis_preparation_name_max_size_KO'],
                type_file: [Array( 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
), 'nuevo_file_analysis_preparation_file_type_KO'],
                max_size_file: [2000000, 'nuevo_file_analysis_preparation_max_size_file_KO'],
                reg_exp: ['^[A-Za-z]+\\.(pdf|doc|docx)$', 'nuevo_file_analysis_preparation_name_format_KO'],
            },
            SEARCH: {
                max_size: [100, 'nuevo_file_analysis_preparation_name_max_size_KO'],
                type_file: [Array( 'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
), 'nuevo_file_analysis_preparation_file_type_KO'],
                reg_exp: ['^$|^[A-Za-z]+\\.(pdf|doc|docx)$', 'nuevo_file_analysis_preparation_name_format_KO'], // Permite vacío o nombre de archivo
            }
        }
    }
}
};
        
