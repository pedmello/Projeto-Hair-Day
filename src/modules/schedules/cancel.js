import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel.js";

const periods = document.querySelectorAll('.period');

//Gerar evento de click para cada lista (manha, tarde e noite)

periods.forEach((periods) => {
    //capturar o evento de click

    periods.addEventListener('click', async (event) => {
        //verificar se o elemento clicado é um botão.

        if (event.target.classList.contains('cancel-icon')) {
            //Obtem a li pai do elemento clicado
            const item = event.target.closest('li');

            //Pega o ID do agendamento para remover
            const {id} = item.dataset;

            //Confirma que o id foi selecionado
            if(id) {
                //confirma se o usuario quer remover o agendamento
                const isConfirm = confirm
                ('Tem certeza que deseja cancelar este agendamento?');

                //Se o usuario confirmar, chama a função de cancelamento
                if (isConfirm) {
                    //Faz a requisição na api para cancelar
                    await scheduleCancel({id});

                    // Recarrega os agendamentos após o cancelamento
                    schedulesDay(); 
                }

            }
        }  
    })
})