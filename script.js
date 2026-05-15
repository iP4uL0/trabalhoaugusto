document.addEventListener('DOMContentLoaded', () => {
    
    // BANCO DE DADOS DE COMPARAÇÃO (Com Vereditos)
    const criteriaData = [
        { 
            title: "1. Licenciamento e Código", 
            free: "Código Aberto (Open Source). Qualquer pessoa pode ver como o sistema foi feito. Totalmente gratuito para baixar, usar e alterar.", 
            paid: "Código Fechado. Apenas os engenheiros da empresa criadora sabem como funciona. Exige pagamento de licença ou assinatura.",
            verdict: "Vence o Livre. A liberdade do código aberto permite inovações globais sem barreiras financeiras ou restrições."
        },
        { 
            title: "2. Segurança e Privacidade", 
            free: "Alta segurança. Especialistas auditam o código; poucos vírus são desenvolvidos para ele. Não rastreia os dados do usuário.", 
            paid: "Mais vulnerável. É o alvo número 1 de hackers devido à sua popularidade. Coleta muitos dados de telemetria.",
            verdict: "Vence o Livre. É a escolha definitiva para quem não abre mão da privacidade e de um ambiente menos suscetível a vírus."
        },
        { 
            title: "3. Facilidade de Uso", 
            free: "Exige uma leve curva de aprendizado inicial, embora distribuições como o Linux Mint sejam extremamente amigáveis.", 
            paid: "Curva de aprendizado quase zero, pois a grande maioria das pessoas já cresceu usando interfaces do Windows e macOS.",
            verdict: "Vence o Pago. A familiaridade histórica torna a adoção imediata e confortável para o usuário comum."
        },
        { 
            title: "4. Desempenho em PCs Antigos", 
            free: "Excelente para reviver computadores antigos. Gasta pouquíssima memória RAM e processamento para tarefas básicas.", 
            paid: "Pesado e exigente. Sistemas novos (como o Windows 11) descartam PCs de poucos anos atrás por requisitos de hardware.",
            verdict: "Vence o Livre. Prolonga a vida útil de hardwares que de outra forma iriam para o lixo eletrônico."
        },
        { 
            title: "5. Jogos e Softwares Profissionais", 
            free: "Possui ótimas alternativas gratuitas, mas falha em não ter suporte nativo da Adobe e sofre com Anti-Cheats de jogos competitivos.", 
            paid: "Domínio absoluto. Todos os softwares comerciais (Photoshop, Office) e jogos AAA são projetados primeiro para eles.",
            verdict: "Vence o Pago. Se o seu foco é edição profissional audiovisual ou mercado de games hardcore, eles são indispensáveis."
        },
        { 
            title: "6. Customização Visual", 
            free: "Liberdade total para alterar completamente a interface gráfica. Pode ficar igual ao Mac, Windows ou algo totalmente novo.", 
            paid: "Extremamente engessado, limitando-se a temas claros/escuros, papéis de parede e cores de destaque.",
            verdict: "Vence o Livre. O sistema se molda exatamente à preferência criativa de quem o utiliza."
        },
        { 
            title: "7. Mercado de Trabalho e Suporte", 
            free: "Suporte feito em fóruns. Dominante em carreiras específicas: programação, servidores em nuvem e segurança da informação.", 
            paid: "Suporte corporativo garantido. É o padrão em 90% dos escritórios, facilitando a troca de arquivos e treinamento de equipes.",
            verdict: "Empate técnico. Depende inteiramente de qual área profissional você pretende atuar."
        }
    ];

    const listContainer = document.getElementById('criteria-list');
    const contentTitle = document.getElementById('content-title');
    const contentFree = document.getElementById('content-free');
    const contentPaid = document.getElementById('content-paid');
    const contentVerdict = document.getElementById('content-verdict'); // Novo campo de Veredito

    // GERADOR DINÂMICO DOS BOTÕES
    criteriaData.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.className = 'criteria-btn';
        btn.innerText = item.title;
        
        btn.addEventListener('click', () => {
            // Remove a classe ativa de todos
            document.querySelectorAll('.criteria-btn').forEach(b => b.classList.remove('active'));
            // Adiciona a classe ativa no clicado
            btn.classList.add('active');
            
            // Troca os textos da tela
            contentTitle.innerText = item.title;
            contentFree.innerText = item.free;
            contentPaid.innerText = item.paid;
            contentVerdict.innerText = item.verdict;
        });

        listContainer.appendChild(btn);

        // Dispara o clique no primeiro item ao carregar a página
        if(index === 0) {
            btn.click();
        }
    });
}); 