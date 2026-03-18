INSTRUÇÕES - SISTEMA DE NOTAS ESCOLARES

PARTE 1 - Java e Maven
É necessário ter o Java e o Maven instalados.

=== Java
1. Acesse o site https://www.oracle.com/java/technologies/downloads/ ou https://adoptium.net/. Eu instalei o Java pelo primeiro site; escolhi a versão 25, pois era a mais recente com Long-Term Support (LTS)
2. Escolha a versão que melhor se encaixa nos requisitos do seu computador
3. Faça o download do arquivo, execute e faça a instalação

=== Maven
1. Acesse o site https://maven.apache.org/download.cgi e escolha o arquivo apache.maven-3.9.xx-bin.zip. O xx é o número que pode mudar dependendo da versão mais recente
2. O arquivo vai vir zipado, então vá ao explorador de arquivos e clique com botão direito sobre ele. Selecione a opção "Extrair tudo..." e extraia para a pasta "C:\Arquivos de Programas\Apache" (Windows). 

== Configurando as variáveis
Windows:
1. Clique no botão "iniciar"
2. Pesquise: "variáveis de ambiente" e clique em "Editar variáveis de ambiente do sistema"
3. Clique em "Variáveis do sistema" > "Novo..."
    3.1. Preencha assim:
        Nome da variável: MAVEN_HOME
        Valor da variável (exemplo): C:\Arquivos de Programa\Apache\apache-maven-3.9.14
        ***Obs.: O valor da variável depende de onde você extraiu o Maven
4. Clique "ok"
5. Procure a variável chamada "Path" e clique nela
    5.1. Clique em "Editar"
    5.2. Clique em "Novo"
    5.3. Escreva: %MAVEN_HOME%\bin
6. Clique "OK" para todas as janelas do Painel de Controle que você abriu

== Verificando se o Maven e Java estão instalados
1. No Prompt de Comando, digite: java -version
O ideal é aparecer algo como "java version 25.0.2 (exemplo)"
2. Ainda no Prompt, digite: mvn -version
O ideal é aparecer algo do tipo "Apache Maven 3.9.14"
Se der errado, repita os passos anteriores

== Inicializando o sistema
1. Vá até o Explorador de Arquivos e clique uma vez na barra onde fica indicado o caminho dos arquivos
    OBS: faça isso quando estiver na pasta onde o projeto está, exemplo: C:\Users\Mariana\SistemaNotas
2. Copie o endereço
3. Abra o Prompt de Comando e digite: cd C:\Users\... (O caminho supracitado onde estão os seus arquivos)
4. Agora no diretório correto, digite: mvn spring-boot:run
5. Aguarde aparecer "Started NotasApplication in x seconds"
6. Digite no navegador: localhost:8085 e o sistema irá aparecer

Pronto! Você configurou o sistema e está pronto para usar.