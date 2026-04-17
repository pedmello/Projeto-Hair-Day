import { apiConfig } from "./api-config";

export async function scheduleNew({ id, name, when}) {
    try {
        //Fazendo a requisição para enviar os dados do agendamento
        await fetch(`${apiConfig.baseUrl}/schedules`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                id, 
                name, 
                when,
            })
        })

        //Exibindo uma mensagem de sucesso para o usuário

        alert("Agendamento realizado com Sucesso!")
    } catch (error) {
        console.log(error);
        alert("Não foi possível realizar o Agendamento, tente novamente mais tarde.")
    }
}