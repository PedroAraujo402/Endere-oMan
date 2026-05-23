const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const cepInformado = document.getElementById('cep').value.trim();

    if (cepInformado.length !== 8) {
        alert('Por favor, informe um CEP com 8 dígitos.');
        return;
    }

    fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById('rua').value = data.logradouro || '';
                document.getElementById('bairro').value = data.bairro || '';
                document.getElementById('cidade').value = data.localidade || '';
                document.getElementById('estado').value = data.uf || '';
            } else {
                alert('CEP não encontrado. Por favor, verifique o número e tente novamente.');
            }
        })
        .catch(error => {
            console.error('Erro ao buscar o CEP:', error);
            alert('Erro ao buscar o CEP. Tente novamente mais tarde.');
        });
});