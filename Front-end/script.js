const form = document.getElementById('leadForm')

async function handleForm(event) {
    event.preventDefault()

    const leadName = document.getElementById('nome').value
    const leadContact = document.getElementById('whatsapp').value
    const leadMensage = document.getElementById('mensagem').value

    const leadData = {
        nome: leadName,
        whatsapp: leadContact,
        mensagem: leadMensage
    }

    console.log(leadData)

    try {
        const response = await fetch(`${config.apiUrl}/leads`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(leadData)
        })

        const data = await response.json()

        console.log('Resposta do servidor:', data)

        if (!response.ok) {
            alert(data.message)
            return
        }

        console.log('Servidor respondeu com sucesso')

        const text = encodeURIComponent(
            `Olá! Me chamo ${leadName}. ${leadMensage}`
        )

        console.log('Tentando abrir WhatsApp...')
        console.log('Telefone:', config.whatsapp)
        console.log('Mensagem:', text)

        window.location.href = `https://wa.me/${config.whatsapp}?text=${text}`
    } catch (error) {
        console.error('Erro ao enviar lead:', error)

        alert('Não foi possível enviar seus dados. Tente novamente.')
    }
}

form.addEventListener('submit', handleForm)