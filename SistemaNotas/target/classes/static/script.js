const API_URL = '/api';

/* addEventListener = espera alguma coisa acontecer
nesse caso, o "alguma coisa" seria o submit/envio do form*/
document.getElementById('alunoForm').addEventListener('submit', async (e) => {

    // nao deixa a pag recarregar
    e.preventDefault();

    //parseInt = transforma o texto do input em inteiro
    const aluno = {
        nome: document.getElementById('nome').value,
        nota1: parseInt(document.getElementById('nota1').value),
        nota2: parseInt(document.getElementById('nota2').value),
        nota3: parseInt(document.getElementById('nota3').value),
        nota4: parseInt(document.getElementById('nota4').value),
        nota5: parseInt(document.getElementById('nota5').value),
        freq1: parseInt(document.getElementById('freq1').value),
        freq2: parseInt(document.getElementById('freq2').value),
        freq3: parseInt(document.getElementById('freq3').value),
        freq4: parseInt(document.getElementById('freq4').value),
        freq5: parseInt(document.getElementById('freq5').value)
    };

    try {
        const response = await fetch(`${API_URL}/alunos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(aluno)
        });

        if (response.ok) {

            alert('Estudante cadastrado no sistema!');

            
            document.getElementById('alunoForm').reset();

            carregarAlunos();

            carregarRelatorios();

        } else {
            alert('Houve um erro ao cadastrar o aluno no sistema...');
        }

    } catch (error) {
        console.error('Erro:', error);
        alert('Erro ao conectar com o servidor. Siga as instruções e tente novamente.');
    }
});

document.getElementById('limparBtn').addEventListener('click', async () => {

    if (confirm('Deseja limpar todos os dados?')) {

        try {
            await fetch(`${API_URL}/alunos`, {
                method: 'DELETE'
            });

            carregarAlunos();
            carregarRelatorios();

            alert('Dados limpos com sucesso!');

        } catch (error) {
            console.error('Erro:', error);
            alert('Erro ao limpar dados.');
        }
    }
});

async function carregarAlunos() {

    try {

        const response = await fetch(`${API_URL}/alunos`);

        const alunos = await response.json();

        const lista = document.getElementById('alunosList');

        if (alunos.length === 0) {
            lista.innerHTML = '<p class="empty-message">Nenhum aluno cadastrado ainda.</p>';
            return;
        }

        lista.innerHTML = alunos.map(aluno => {

            const media = (aluno.nota1 + aluno.nota2 + aluno.nota3 + aluno.nota4 + aluno.nota5) / 5;

            const frequencia = (aluno.freq1 + aluno.freq2 + aluno.freq3 + aluno.freq4 + aluno.freq5) / 5;

            return `
                <div class="aluno-card">
                    <h4>${aluno.nome}</h4>
                    <div class="aluno-info">
                        <div><span>Média:</span> ${media.toFixed(1)}</div>
                        <div><span>Frequência:</span> ${frequencia.toFixed(1)}%</div>
                        <div><span>Nota 1:</span> ${aluno.nota1}</div>
                        <div><span>Nota 2:</span> ${aluno.nota2}</div>
                        <div><span>Nota 3:</span> ${aluno.nota3}</div>
                        <div><span>Nota 4:</span> ${aluno.nota4}</div>
                        <div><span>Nota 5:</span> ${aluno.nota5}</div>
                    </div>
                </div>
            `;

        }).join('');

    } catch (error) {
        console.error('Erro:', error);
    }
}

async function carregarRelatorios() {

    try {
        const response = await fetch(`${API_URL}/relatorios`);
        const relatorios = await response.json();
        const mediaDisciplinas = document.getElementById('mediaDisciplinas');

        if (relatorios.mediaDisciplinas) {
            mediaDisciplinas.innerHTML = relatorios.mediaDisciplinas
                .map((media, index) =>
                    `<div><span>Disciplina ${index + 1}:</span> <strong>${media.toFixed(1)}</strong></div>`
                )
                .join('');
        }

        const mediaGeral = document.getElementById('mediaGeral');

        // Se existir média geral, mostra na tela
        if (relatorios.mediaGeral !== undefined) {
            mediaGeral.innerHTML = relatorios.mediaGeral.toFixed(1);
        }

        const baixaFreq = document.getElementById('baixaFrequencia');

        if (relatorios.baixaFrequencia && relatorios.baixaFrequencia.length > 0) {

            baixaFreq.innerHTML = '<ul>' +
                relatorios.baixaFrequencia
                    .map(nome => `<li>${nome}</li>`)
                    .join('') +
                '</ul>';

        } else {
            baixaFreq.innerHTML = '<p class="empty-message">Nenhum aluno com frequência baixa.</p>';
        }

        const acimaMedia = document.getElementById('acimaMedia');

        if (relatorios.acimaMedia && relatorios.acimaMedia.length > 0) {

            acimaMedia.innerHTML = '<ul>' +
                relatorios.acimaMedia
                    .map(nome => `<li>${nome}</li>`)
                    .join('') +
                '</ul>';

        } else {
            acimaMedia.innerHTML = '<p class="empty-message">Nenhum aluno acima da média.</p>';
        }

    } catch (error) {
        console.error('Erro:', error);
    }
}

carregarAlunos();
carregarRelatorios();
