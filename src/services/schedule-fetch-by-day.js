import dayjs from "dayjs"
import { apiConfig } from "../services/api-config"

//Buscar agendamentos filtrados pelo dia selecionado

export async function scheduleFetchByDay({ date }) {
    try {
        //Fazendo a requisição para buscar os agendamentos do dia selecionado
        const response = await fetch(`${apiConfig.baseUrl}/schedules`) 
    
        //Converte para JSON os dados recebidos da API
        const data = await response.json()

        //Filtra os agendamentos pelo dia selecionado
        const dailySchedules = data.filter((schedule) =>  dayjs(date).isSame(schedule.when, 'day'))

        return dailySchedules
    
    } catch (error) {
        console.log(error);
        alert("Não foi possível buscar os agendamentos do dia selecionado")
    }
}