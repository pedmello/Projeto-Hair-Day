import dayjs from "dayjs";
import {scheduleNew} from "../../services/schedule-new.js"
import {schedulesDay} from "../schedules/load.js"

const form = document.querySelector('form');
const selectedDate = document.getElementById("date")
const clientName = document.getElementById("client")

// Data atual para o input de data
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

//Carrega a data atual no input de data e Definir data mínima para o input de data
selectedDate.value = inputToday;
selectedDate.min = inputToday;


form.onsubmit = async (event) => {
    event.preventDefault();

    try {
        //Recuperando o nome do Cliente
        const name = clientName.value.trim();
        
        if (!name) {
            return alert("Por favor, preencha o nome do cliente.")
        }

        //Recuperando o horário selecionado
        const hourSelected = document.querySelector(".hour-selected")
        
        if (!hourSelected) {
            return alert("Por favor, selecione um horário para o agendamento.")
        }

        //Recuperar somente a hora
        const [hour] = hourSelected.innerText.split(":")
    

        //Inserir hora na Data
        const when = dayjs(selectedDate.value).add(hour, "hour");
        
        //gerar um ID
        const id = new Date().getTime().toString();

        //Faz o agendamento
        await scheduleNew({
            id, 
            name, 
            when,
        })

        //Recarrega os agendamentos do dia
        await schedulesDay();

        //Limpa o input do nome do cliente
        clientName.value = "";
        
    } catch (error) {
        alert("Não foi possível realizar o Agendamento, tente novamente mais tarde.")
        console.log(error);
    }



}