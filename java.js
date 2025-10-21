document.getElementById('cepForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const resultDiv = document.getElementById('result');
    resultDiv.classList.remove('visible'); 
    resultDiv.innerHTML = '<p>Consultando...</p>';

   
    const cep = document.getElementById('cepInput').value.replace(/\D/g, '');

    if (cep.length !== 8) {
        resultDiv.innerHTML = '<p>Por favor, insira um CEP válido com 8 dígitos.</p>';
        resultDiv.classList.add('visible');
        return;
    }

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(data => {
            if (data.erro) {
                resultDiv.innerHTML = '<p>CEP não encontrado.</p>';
            } else {
                resultDiv.innerHTML = `
                    <h2>Endereço Encontrado:</h2>
                    <p><strong>Logradouro:</strong> ${data.logradouro || 'N/A'}</p>
                    <p><strong>Bairro:</strong> ${data.bairro || 'N/A'}</p>
                    <p><strong>Cidade:</strong> ${data.localidade || 'N/A'}</p>
                    <p><strong>Estado:</strong> ${data.uf || 'N/A'}</p>
                `;
            }
            resultDiv.classList.add('visible'); 
        })
        .catch(error => {
            resultDiv.innerHTML = '<p>Erro ao consultar o CEP.</p>';
            resultDiv.classList.add('visible');
            console.error(error);
        });
});
