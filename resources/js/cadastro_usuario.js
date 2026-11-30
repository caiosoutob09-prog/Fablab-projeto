$(document).ready(function(){

    $("#btncad_usuario").click(function(){

        if($("#nome_usuario").val() == "" || $("#email_usuario").val() == "" ||
        $("#senha_usuario").val() == "" || $("#tipo_usuario").val() == "" || $("#turma_usuario").val() == ""){
            Swal.fire({
                icon: 'error',
                title: 'Erro',
                text: 'Por favor, preencha todos os campos.'
            });
            return false;
        }

        let formData = new FormData();
        formData.append("nome", $("#nome_usuario").val());
        formData.append("email", $("#email_usuario").val());
        formData.append("senha", $("#senha_usuario").val());
        formData.append("nivel", $("#tipo_usuario").val());
        formData.append("turma", $("#turma_usuario").val());

        $.ajax({
            type: "POST",
            url: "/api/cadastrar_usuario",
            data: formData,
            processData: false,
            contentType: false,
            success: function(response){
                console.log(response);
                if(response.error == 'n'){
                    Swal.fire({
                        icon: 'success',
                        title: 'Sucesso',
                        text: 'Usuário cadastrado com sucesso.'
                    });
                }else{
                    Swal.fire({
                        icon: 'error',
                        title: 'Erro',
                        text: response.message || response.msg_error || 'Ocorreu um erro ao cadastrar o usuário.'
                    });
                }
            }
        });
    });
});
