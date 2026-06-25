// LPIC-1 Exame 101 — Tópico 103: Comandos GNU e Unix (PARTE 1: 103.1-103.4)
// Peso oficial: 103.1=4, 103.2=2, 103.3=4, 103.4=4 (subtotal=14 da parte 1; tópico completo=26)
const EXAM101_TOPICO103_PARTE1 = [

// ===================== 103.1 — Trabalhar na linha de comando (peso 4) =====================
{ id:"103.1-01", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando exibe o caminho completo do diretório de trabalho atual?",
  options:["pwd","cwd","cd .","path"], correct:0,
  explanation:"pwd (print working directory) exibe o caminho absoluto do diretório em que o usuário está atualmente." },

{ id:"103.1-02", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual opção do comando uname exibe todas as informações disponíveis sobre o sistema (kernel, hostname, arquitetura etc.) de uma só vez?",
  options:["-a, --all","-s, --kernel-name","-v, --kernel-version","-o, --operating-system"], correct:0,
  explanation:"uname -a (--all) imprime todas as informações disponíveis, na ordem: kernel, hostname, release, version, machine, processor, plataforma e SO." },

{ id:"103.1-03", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando deve ser usado quando você não tem certeza do nome exato do comando, mas quer pesquisar nas descrições das páginas de manual por uma palavra-chave (ex: 'kernel')?",
  options:["man -k","apropos","whatis -s","info --search"], correct:1,
  explanation:"apropos pesquisa pelos nomes e descrições curtas das páginas man que contenham a palavra-chave informada, útil quando não se sabe o nome exato do comando." },

{ id:"103.1-04", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"O comando 'type cp kill' informa que cp é um arquivo em /bin/cp e que kill é um 'shell builtin'. O que isso significa sobre kill?",
  options:["kill é um alias definido pelo usuário","kill é, na verdade, parte do próprio shell Bash, e não um binário externo","kill não existe no sistema","kill requer privilégios root para ser executado"], correct:1,
  explanation:"Um comando 'shell builtin' é implementado dentro do próprio shell (Bash), não sendo um arquivo binário separado no sistema de arquivos." },

{ id:"103.1-05", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual é a diferença prática entre os comandos type e which ao consultar a localização de um comando?",
  options:["Não há diferença, são idênticos","which retorna apenas a localização absoluta do comando; type também identifica se é builtin, alias, hashed ou binário","type só funciona com comandos GNU","which é exclusivo de scripts, nunca usado interativamente"], correct:1,
  explanation:"which retorna somente a localização absoluta de um comando externo, enquanto type fornece informação adicional, como se o comando é um shell builtin, alias ou está na tabela hash." },

{ id:"103.1-06", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"O que significa um comando aparecer como 'hashed' na saída do comando type?",
  options:["O comando está corrompido","O comando foi adicionado a uma tabela hash para acesso mais rápido em execuções futuras, pois já foi usado recentemente","O comando foi criptografado","O comando é um link simbólico quebrado"], correct:1,
  explanation:"Quando um comando é executado, o Bash o adiciona a uma tabela de hash interna para acelerar buscas futuras por aquele comando na sessão atual." },

{ id:"103.1-07", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando exibe informações sobre comandos internos (builtins) do shell, ao contrário do man que foca em comandos externos?",
  options:["info","help","builtin --list","type --internal"], correct:1,
  explanation:"O comando help exibe informações sobre comandos internos (builtin) do shell Bash, que normalmente não possuem páginas man próprias." },

{ id:"103.1-08", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando exibe os comandos mais recentemente executados na sessão atual do shell, em ordem numerada?",
  options:["log","history","last","record"], correct:1,
  explanation:"history exibe a lista de comandos executados recentemente, numerados em ordem sequencial, podendo ser filtrada com pipes (ex: history | grep termo)." },

{ id:"103.1-09", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Por que comandos digitados recentemente podem não aparecer ainda no arquivo ~/.bash_history, mesmo já estando disponíveis via history?",
  options:["O arquivo .bash_history é somente leitura","Comandos recentes só são gravados no arquivo .bash_history ao final da sessão (logout)","O Bash limita o arquivo a 10 linhas","O arquivo .bash_history foi descontinuado"], correct:1,
  explanation:"Embora adicionados instantaneamente ao banco de dados dinâmico do history, os comandos só são persistidos no arquivo .bash_history quando a sessão do shell é encerrada." },

{ id:"103.1-10", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando exibe (e permite modificar) o valor de todas as variáveis de ambiente atualmente exportadas, incluindo PATH?",
  options:["env","echo","set --export","printenv -a"], correct:0,
  explanation:"O comando env exibe as variáveis de ambiente exportadas da sessão atual, como PATH, HOME, USER, entre outras." },

{ id:"103.1-11", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual a diferença entre os comandos env e set ao listar variáveis?",
  options:["São totalmente idênticos","set exibe todas as variáveis e funções do shell (incluindo locais não exportadas); env mostra apenas as variáveis exportadas para processos filhos","env é mais lento que set","set só funciona em scripts, nunca interativamente"], correct:1,
  explanation:"set exibe TODAS as variáveis e funções (locais e exportadas), enquanto env mostra apenas as variáveis efetivamente exportadas, visíveis a processos filhos." },

{ id:"103.1-12", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Após criar uma variável local com 'myvar=hello', ela estará disponível em um novo shell filho aberto com o comando 'bash'?",
  options:["Sim, sempre","Não, a menos que seja exportada com o comando export antes de abrir o novo shell","Sim, mas apenas por 5 minutos","Apenas se o usuário for root"], correct:1,
  explanation:"Uma variável criada sem export é local àquela sessão de shell; só fica disponível em shells filhos depois de executado export <variável>." },

{ id:"103.1-13", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando remove completamente uma variável de ambiente ou de shell, incluindo seus atributos?",
  options:["unset NOME_VAR","rm $NOME_VAR","export -d NOME_VAR","clear NOME_VAR"], correct:0,
  explanation:"unset NOME_VAR (sem o $ antes do nome) remove a variável (ou função) do ambiente do shell." },

{ id:"103.1-14", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"O que ocorre ao executar 'unset PATH' e em seguida tentar rodar um comando como 'sudo cat /etc/shadow'?",
  options:["O comando funciona normalmente, pois sudo está sempre acessível","O comando falha, pois o shell não consegue mais localizar binários sem caminhos absolutos, a menos que se informe o caminho completo do executável","O sistema reinicia automaticamente","O Bash recria o PATH automaticamente"], correct:1,
  explanation:"Sem a variável PATH, o shell não tem onde procurar pelos binários (como sudo, em /usr/bin/sudo), exigindo o caminho absoluto explícito para executar qualquer comando." },

{ id:"103.1-15", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Ao digitar 'touch my big file' (sem aspas) no Bash, quantos arquivos são criados e por quê?",
  options:["Um arquivo chamado 'my big file'","Três arquivos: 'my', 'big' e 'file', pois o Bash interpreta os espaços como separadores de argumentos","Nenhum arquivo, pois o comando falha","Um erro de sintaxe é exibido"], correct:1,
  explanation:"Sem aspas ou escape, o Bash trata cada espaço como separador, interpretando 'my', 'big' e 'file' como três argumentos (nomes de arquivo) distintos para o touch." },

{ id:"103.1-16", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual é a diferença de comportamento entre aspas simples (') e aspas duplas (\") ao proteger uma string de caracteres especiais no Bash?",
  options:["Não há diferença alguma","Aspas simples preservam o valor literal de TODOS os caracteres; aspas duplas preservam todos exceto $, ` e \\","Aspas duplas são mais restritivas que simples em todos os casos","Aspas simples não funcionam com espaços"], correct:1,
  explanation:"Aspas simples ('...') tratam tudo literalmente; aspas duplas (\"...\") preservam a maioria dos caracteres, mas ainda permitem expansão de variáveis ($), substituição de comando (`) e barra invertida (\\)." },

{ id:"103.1-17", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual caractere, colocado antes de um caractere especial, faz com que o Bash o leia literalmente (escape), como em 'my\\ big\\ file'?",
  options:["O sinal de porcentagem (%)","A barra invertida (\\)","O til (~)","O sinal de arroba (@)"], correct:1,
  explanation:"A barra invertida (\\) escapa o caractere especial imediatamente seguinte, fazendo com que o Bash o trate literalmente em vez de interpretá-lo." },

{ id:"103.1-18", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Dentro de aspas duplas no Bash, qual destes comportamentos AINDA ocorre normalmente (não é bloqueado pelas aspas duplas)?",
  options:["A expansão de uma variável com $","A interpretação de um asterisco (*) como curinga de globbing","A divisão automática por espaços do conteúdo entre aspas","A interpretação de colchetes [ ] como curinga"], correct:0,
  explanation:"Aspas duplas preservam a maioria dos caracteres especiais literalmente, EXCETO $ (expansão de variável), ` (substituição de comando) e \\ (escape), que continuam funcionando." },

{ id:"103.1-19", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Para exportar permanentemente uma variável de ambiente para todas as sessões futuras de um usuário, onde a linha 'export VAR=valor' deve ser adicionada?",
  options:["Apenas digitada no terminal a cada login","Em um arquivo de inicialização do shell, como ~/.bashrc ou ~/.bash_profile","No arquivo /etc/fstab","No histórico de comandos (history)"], correct:1,
  explanation:"Para persistir entre sessões e reinicializações, a variável deve ser exportada dentro de um script de inicialização do shell, como ~/.bashrc, em vez de apenas digitada interativamente." },

{ id:"103.1-20", subtopic:"103.1", subtopicName:"Trabalhar na linha de comando",
  question:"Qual comando consultaria rapidamente o número exato da versão do kernel Linux em execução, sem exibir informações adicionais como hostname ou arquitetura?",
  options:["uname -v","uname -a | head -1","uname --kernel-name","cat /proc/version | head -c 20"], correct:0,
  explanation:"uname -v (--kernel-version) exibe especificamente a versão do kernel; -r (--kernel-release) também é comumente usado para esse propósito, dependendo do nível de detalhe desejado." },

// ===================== 103.2 — Processar fluxos de texto usando filtros (peso 2) =====================
{ id:"103.2-01", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando exibe, por padrão, as primeiras 10 linhas de um arquivo de texto?",
  options:["top","head","first","begin"], correct:1,
  explanation:"head exibe as primeiras 10 linhas de um arquivo por padrão; a opção -n permite alterar essa quantidade (ex: head -n 20)." },

{ id:"103.2-02", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual opção do comando tail permite monitorar continuamente um arquivo, exibindo novas linhas conforme são escritas (útil para acompanhar logs em tempo real)?",
  options:["-c","-f","-n","-r"], correct:1,
  explanation:"tail -f (follow) acompanha um arquivo em tempo real, exibindo cada nova linha conforme é adicionada, muito usado para monitorar arquivos de log." },

{ id:"103.2-03", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando conta o número de linhas, palavras e caracteres de um arquivo de texto, e com qual opção exibimos apenas o número de linhas?",
  options:["wc; opção -l","count; opção -lines","nl; opção -count","cat -c; opção -l"], correct:0,
  explanation:"wc (word count) conta linhas, palavras e caracteres por padrão; a opção -l restringe a saída apenas à contagem de linhas." },

{ id:"103.2-04", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando organiza as linhas de um arquivo de texto em ordem alfabética, numérica ou aleatória (com -R)?",
  options:["order","sort","arrange","seq"], correct:1,
  explanation:"sort organiza linhas de texto; pode ser usado com -n para ordem numérica, -r para ordem inversa, e -R para ordem aleatória." },

{ id:"103.2-05", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando remove (ou conta, com -c) linhas duplicadas ADJACENTES em um fluxo de texto?",
  options:["dedupe","uniq","distinct","singular"], correct:1,
  explanation:"uniq filtra linhas repetidas adjacentes; -c conta quantas vezes cada linha aparece. Para detectar duplicatas não adjacentes, o texto deve ser ordenado primeiro com sort." },

{ id:"103.2-06", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"No comando 'cut -d: -f1 /etc/passwd', o que as opções -d e -f representam, respectivamente?",
  options:["Diretório e formato","Delimitador (caractere separador de campos) e número do campo a extrair","Profundidade de busca e filtro","Data e frequência"], correct:1,
  explanation:"-d define o delimitador (no caso, dois-pontos :) e -f especifica qual(is) campo(s) extrair; -f1 extrai o primeiro campo de cada linha." },

{ id:"103.2-07", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando uniria (colaria) colunas de dois arquivos lado a lado, linha por linha, separadas por um delimitador?",
  options:["join","paste","merge","cut --combine"], correct:1,
  explanation:"paste une arquivos lado a lado em colunas, usando um separador de campo (tab por padrão, ou outro definido com -d)." },

{ id:"103.2-08", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando divide um arquivo grande em partes menores, por exemplo de 100 linhas cada?",
  options:["split","divide","chunk","fragment"], correct:0,
  explanation:"split divide um arquivo em partes conforme critérios definidos (ex: número de linhas com -l, ou tamanho com -b)." },

{ id:"103.2-09", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando exibe o conteúdo de um arquivo prefixando cada linha com seu número sequencial, gerando um novo arquivo numerado?",
  options:["wc -l","nl","cat -n only","count-lines"], correct:1,
  explanation:"nl (number line) exibe e numera as linhas de um arquivo de texto, sendo diferente do simples 'cat -n' por ter opções mais refinadas de formatação de numeração." },

{ id:"103.2-10", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando do sed remove a opção de imprimir automaticamente cada linha processada, exibindo somente o que for explicitamente solicitado com 'p'?",
  options:["sed -n","sed -q","sed -s","sed -v"], correct:0,
  explanation:"A opção -n do sed suprime a impressão automática de cada linha, mostrando apenas as linhas explicitamente selecionadas pelo comando p (print)." },

{ id:"103.2-11", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"No comando sed, qual sintaxe substitui a primeira ocorrência de 'cat' por 'dog' em cada linha de um arquivo?",
  options:["sed s/cat/dog/ arquivo","sed -r cat dog arquivo","sed replace cat dog arquivo","sed -e cat=dog arquivo"], correct:0,
  explanation:"A sintaxe sed s/padrão/substituto/ realiza a substituição da primeira ocorrência de 'padrão' por 'substituto' em cada linha processada." },

{ id:"103.2-12", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual opção do sed permite editar um arquivo diretamente 'in-place', criando opcionalmente um backup com a extensão fornecida (ex: -i.backup)?",
  options:["-i","-e","-f","-x"], correct:0,
  explanation:"sed -i edita o arquivo diretamente; ao fornecer uma extensão junto (ex: -i.backup), o arquivo original é salvo com essa extensão antes da modificação." },

{ id:"103.2-13", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Quais três comandos são usados para calcular checksums/hashes de arquivos e verificar sua integridade, mencionados como obrigatórios para o exame?",
  options:["crc32sum, md5sum, base64sum","md5sum, sha256sum, sha512sum","hashsum, checksum, verifysum","gpgsum, shasum, cksum"], correct:1,
  explanation:"md5sum, sha256sum e sha512sum são os utilitários de checksum/hash explicitamente citados como necessários para o exame LPIC-1." },

{ id:"103.2-14", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual opção dos comandos de hash (ex: sha256sum) permite verificar a integridade de um arquivo comparando-o com um valor previamente calculado e salvo em outro arquivo?",
  options:["-c, --check","-v, --verify","-t, --test","-d, --diff"], correct:0,
  explanation:"sha256sum -c arquivo_de_hashes.txt verifica se o(s) arquivo(s) listado(s) correspondem ao(s) hash(es) salvos, exibindo 'OK' ou 'FAILED'." },

{ id:"103.2-15", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando exibe o conteúdo de um arquivo binário em formato octal (padrão), hexadecimal (-x) ou caractere (-c)?",
  options:["xxd","od","hexdump","dump"], correct:1,
  explanation:"od (octal dump) exibe arquivos binários ou de texto em diferentes notações: octal por padrão, ou hexadecimal/caractere com as opções -x e -c respectivamente." },

{ id:"103.2-16", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual opção do comando od remove a coluna de deslocamento de bytes (offset) da saída, mostrando apenas os dados?",
  options:["-An","-x","-c","-o"], correct:0,
  explanation:"od -An (--address-radix=n, 'none') suprime a coluna de deslocamento de bytes, exibindo apenas os valores de dados das colunas." },

{ id:"103.2-17", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Quais comandos são usados, respectivamente, para visualizar o conteúdo de arquivos compactados com bzip2, xz e gzip sem precisar descompactá-los primeiro?",
  options:["unzip, unxz, ungzip","bzcat, xzcat, zcat","bzread, xzread, zread","bdecode, xdecode, zdecode"], correct:1,
  explanation:"bzcat lida com arquivos bzip2, xzcat com arquivos xz e zcat com arquivos gzip, exibindo o conteúdo descompactado direto na saída padrão." },

{ id:"103.2-18", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"O comando 'grep -v cat arquivo.txt' faz o quê?",
  options:["Exibe apenas as linhas que contêm 'cat'","Exibe apenas as linhas que NÃO contêm 'cat'","Conta quantas vezes 'cat' aparece","Substitui 'cat' por outro texto"], correct:1,
  explanation:"A opção -v do grep inverte a correspondência, exibindo somente as linhas que NÃO correspondem ao padrão de busca fornecido." },

{ id:"103.2-19", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"Qual comando 'less' oferece de diferente em relação a simplesmente canalizar a saída de 'cat' para ele?",
  options:["less é mais rápido para arquivos pequenos","less é um paginador que permite navegação (setas) e busca de texto interativa pelo conteúdo, sem precisar de cat","less só funciona com arquivos binários","less não pode ser usado com sudo"], correct:1,
  explanation:"less é um programa de paginação que permite navegar e pesquisar interativamente pelo conteúdo; embora possa receber dados via pipe do cat, é mais pragmático usá-lo diretamente sobre o arquivo." },

{ id:"103.2-20", subtopic:"103.2", subtopicName:"Processar fluxos de texto usando filtros",
  question:"No comando 'cut -d: -f3 /etc/passwd | sort -u | wc -l', qual é o propósito de incluir 'sort -u' antes de contar as linhas?",
  options:["Apenas para ordenar visualmente, sem efeito na contagem","Para eliminar UIDs duplicados antes da contagem, já que usuários especiais podem compartilhar o mesmo UID","Para acelerar a execução do wc","Para converter os UIDs em texto legível"], correct:1,
  explanation:"sort -u remove valores duplicados (já que certos superusuários ou contas especiais podem compartilhar o mesmo UID), garantindo uma contagem precisa de UIDs únicos." },

// ===================== 103.3 — Gerenciamento básico de arquivos (peso 4) =====================
{ id:"103.3-01", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Na saída de 'ls -l', qual caractere na primeira posição indica que o item listado é um diretório?",
  options:["-","d","c","l"], correct:1,
  explanation:"O caractere 'd' na primeira posição indica um diretório; '-' indica arquivo regular e 'c' um arquivo especial de caractere." },

{ id:"103.3-02", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do ls exibe os tamanhos de arquivo em formato legível por humanos (ex: 4.0K, 8.8K) em vez de bytes brutos?",
  options:["-a","-h","-R","-i"], correct:1,
  explanation:"ls -h (human-readable), geralmente combinado com -l, exibe tamanhos em KB/MB/GB em vez do valor exato em bytes." },

{ id:"103.3-03", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do ls exibe também os arquivos ocultos (cujo nome começa com ponto), como .bashrc e .bash_history?",
  options:["-l","-h","-a","-R"], correct:2,
  explanation:"ls -a (all) exibe todos os arquivos, incluindo os ocultos que começam com ponto (.), que normalmente não aparecem em uma listagem simples." },

{ id:"103.3-04", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Sem nenhuma opção, o comando touch arquivo.txt faz o quê se o arquivo já existir?",
  options:["Apaga o conteúdo do arquivo","Retorna um erro de arquivo duplicado","Atualiza a hora de acesso e modificação do arquivo para o horário atual, sem alterar o conteúdo","Renomeia o arquivo automaticamente"], correct:2,
  explanation:"Se o arquivo já existe, touch apenas atualiza seus carimbos de data/hora (acesso e modificação) para o momento atual, sem apagar ou modificar seu conteúdo." },

{ id:"103.3-05", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual é a sintaxe geral do comando cp para copiar um arquivo para um diretório de destino?",
  options:["cp DESTINATION SOURCE","cp SOURCE DESTINATION","copy SOURCE TO DESTINATION","cp -from SOURCE -to DESTINATION"], correct:1,
  explanation:"A sintaxe geral é cp OPTIONS SOURCE DESTINATION, onde SOURCE é o arquivo/diretório de origem e DESTINATION o destino da cópia." },

{ id:"103.3-06", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"O que ocorre ao tentar executar 'cp mydir newcopy' SEM a opção -r, sendo mydir um diretório?",
  options:["O diretório é copiado normalmente","O cp exibe um erro/aviso 'omitting directory', pois precisa da opção -r (ou -R) para copiar diretórios","O sistema cria um link simbólico automaticamente","Apenas os arquivos ocultos são copiados"], correct:1,
  explanation:"Sem -r (recursivo), cp se recusa a copiar diretórios, exibindo uma mensagem como 'cp: omitting directory'; a opção -r é obrigatória para copiar diretórios e seu conteúdo." },

{ id:"103.3-07", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do mv solicita confirmação do usuário antes de sobrescrever um arquivo de destino já existente?",
  options:["-f","-i","-v","-u"], correct:1,
  explanation:"mv -i (interativo) pede confirmação ('overwrite?') antes de sobrescrever um arquivo de destino existente; -f força a sobrescrita sem perguntar." },

{ id:"103.3-08", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual é a diferença essencial entre rmdir e 'rm -r' ao remover diretórios?",
  options:["São comandos idênticos","rmdir só remove diretórios VAZIOS; rm -r remove diretórios mesmo que contenham arquivos e subdiretórios","rmdir é mais rápido em qualquer situação","rm -r não funciona em diretórios"], correct:1,
  explanation:"rmdir só consegue remover diretórios completamente vazios; rm -r (recursivo) remove o diretório e todo seu conteúdo, vazio ou não." },

{ id:"103.3-09", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do mkdir cria automaticamente os diretórios pais necessários, como em 'mkdir -p parents/children'?",
  options:["-p (--parents)","-a (--all)","-r (--recursive)","-f (--force)"], correct:0,
  explanation:"mkdir -p (--parents) cria toda a estrutura de diretórios necessária, incluindo diretórios pais ausentes, sem gerar erro se eles já existirem." },

{ id:"103.3-10", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"No globbing de arquivos do shell, qual caractere curinga representa exatamente UMA ocorrência de qualquer caractere?",
  options:["* (asterisco)","? (ponto de interrogação)","[ ] (colchetes)","% (porcentagem)"], correct:1,
  explanation:"O ponto de interrogação (?) corresponde a exatamente um caractere; o asterisco (*) corresponde a zero ou mais caracteres." },

{ id:"103.3-11", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"O padrão de globbing 'l[aef]st.txt' corresponde a quais nomes de arquivo?",
  options:["Apenas 'last.txt'","'last.txt', 'lest.txt' e 'list.txt'","'last.txt' e 'lest.txt' (não 'list.txt', pois 'i' não está no conjunto)","Qualquer arquivo terminado em .txt"], correct:2,
  explanation:"Os colchetes [aef] correspondem a qualquer UM dos caracteres listados (a, e ou f); como 'i' não está no conjunto, 'list.txt' não corresponde ao padrão." },

{ id:"103.3-12", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual comando localiza arquivos no sistema com base em critérios como nome, tipo, tamanho ou data, percorrendo recursivamente uma hierarquia de diretórios?",
  options:["locate","find","search","where"], correct:1,
  explanation:"find STARTING_PATH OPTIONS EXPRESSION percorre recursivamente a hierarquia de diretórios a partir do caminho inicial, aplicando os critérios fornecidos." },

{ id:"103.3-13", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do find filtra resultados por tipo de item: arquivo regular (f), diretório (d) ou link simbólico (l)?",
  options:["-kind","-type","-class","-format"], correct:1,
  explanation:"A opção -type do find filtra por tipo: -type f para arquivos regulares, -type d para diretórios e -type l para links simbólicos." },

{ id:"103.3-14", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"No comando 'find /var -size +2G', o que o prefixo '+' antes do valor de tamanho indica?",
  options:["Arquivos com exatamente 2GB","Arquivos MAIORES que 2GB","Arquivos MENORES que 2GB","Arquivos modificados há mais de 2 dias"], correct:1,
  explanation:"O prefixo '+' em -size indica 'maior que' o valor especificado; o prefixo '-' indica 'menor que'; sem prefixo, indica um tamanho exato." },

{ id:"103.3-15", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do find permite executar um comando arbitrário (como chmod ou rm) sobre cada resultado encontrado?",
  options:["-run","-exec","-do","-apply"], correct:1,
  explanation:"find ... -exec COMANDO '{}' \\; executa o COMANDO indicado para cada resultado, onde {} é substituído pelo caminho do arquivo encontrado." },

{ id:"103.3-16", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do find, ao final de uma busca, exclui diretamente todos os arquivos correspondentes ao critério, sem precisar de -exec rm?",
  options:["-erase","-delete","-remove","-purge"], correct:1,
  explanation:"find ... -delete remove diretamente todos os arquivos que correspondem à expressão de busca, sendo uma alternativa mais direta a -exec rm '{}' \\;." },

{ id:"103.3-17", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual é a sintaxe básica para criar um arquivo tar compactado com gzip de um diretório chamado 'stuff'?",
  options:["tar -xvf archive.tar.gz stuff","tar -czvf archive.tar.gz stuff","gzip -tar archive.tar.gz stuff","tar --gzip-create archive.tar.gz stuff"], correct:1,
  explanation:"tar -czvf archive.tar.gz stuff cria (-c) um pacote, compacta com gzip (-z), em modo verboso (-v), no arquivo indicado (-f), a partir do diretório stuff." },

{ id:"103.3-18", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Para extrair o conteúdo de um arquivo archive.tar para um diretório específico (/tmp), em vez do diretório atual, qual opção do tar deve ser usada?",
  options:["-D /tmp","-C /tmp","-o /tmp","-T /tmp"], correct:1,
  explanation:"tar -xvf archive.tar -C /tmp extrai o conteúdo do pacote diretamente para o diretório /tmp, em vez do diretório de trabalho atual." },

{ id:"103.3-19", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"Qual opção do tar deve substituir -z (gzip) para criar ou extrair um pacote compactado com bzip2 (.tar.bz2)?",
  options:["-j","-b","-Z","-B"], correct:0,
  explanation:"A opção -j instrui o tar a usar a compactação bzip2, em vez de -z (gzip) ou -J (xz)." },

{ id:"103.3-20", subtopic:"103.3", subtopicName:"Gerenciamento básico de arquivos",
  question:"O comando 'dd if=/dev/sda of=backup.dd bs=4096' faz o quê?",
  options:["Apaga o disco /dev/sda permanentemente","Copia byte a byte todo o conteúdo do disco /dev/sda para o arquivo backup.dd, usando blocos de 4096 bytes","Formata o disco /dev/sda com tamanho de bloco 4096","Compacta o arquivo backup.dd usando o algoritmo dd"], correct:1,
  explanation:"dd com if= (input file) e of= (output file) copia dados de um dispositivo/arquivo para outro; aqui, faz uma cópia bit a bit (imagem) do disco inteiro /dev/sda, usando blocos de 4096 bytes." },

// ===================== 103.4 — Fluxos, pipes e redirecionamentos de saída (peso 4) =====================
{ id:"103.4-01", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Quais são os números de descritor de arquivo padrão para stdin, stdout e stderr, respectivamente?",
  options:["1, 2, 3","0, 1, 2","0, 2, 1","1, 0, 2"], correct:1,
  explanation:"stdin é o descritor 0, stdout é o descritor 1 e stderr é o descritor 2; estes são os três canais padrão de qualquer processo Linux." },

{ id:"103.4-02", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"O comando 'comando > arquivo.txt' é equivalente a qual redirecionamento explícito com descritor de arquivo?",
  options:["0> arquivo.txt","1> arquivo.txt","2> arquivo.txt","3> arquivo.txt"], correct:1,
  explanation:"Quando nenhum descritor é especificado antes de >, o Bash assume o descritor 1 (stdout) por padrão, equivalente a 1> arquivo.txt." },

{ id:"103.4-03", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual redirecionamento captura especificamente as mensagens de erro (stderr) de um comando para um arquivo?",
  options:["1> arquivo","2> arquivo","0> arquivo","&> arquivo apenas"], correct:1,
  explanation:"2> arquivo redireciona especificamente o canal de erro padrão (stderr, descritor 2) para o arquivo indicado, sem afetar o stdout." },

{ id:"103.4-04", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual sintaxe redireciona TANTO stdout quanto stderr para o mesmo arquivo de destino?",
  options:["1>2> arquivo","&> arquivo (ou >& arquivo)","1+2> arquivo","stdall> arquivo"], correct:1,
  explanation:"&> arquivo (ou >& arquivo) redireciona ambos stdout e stderr simultaneamente para o mesmo destino; é importante não deixar espaço junto ao &." },

{ id:"103.4-05", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Em 'comando >log.txt 2>&1', o que a parte '2>&1' realiza, considerando a ordem dos redirecionamentos?",
  options:["Redireciona stdout para o descritor 2 antes de criar log.txt","Redireciona stderr (2) para onde stdout (1) já está apontando, ou seja, para log.txt","Cria dois arquivos de log separados","Inverte stdout e stderr"], correct:1,
  explanation:"Como o redirecionamento de stdout para log.txt já ocorreu antes, 2>&1 faz com que stderr seja enviado para o MESMO destino que stdout já está apontando — o arquivo log.txt." },

{ id:"103.4-06", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Para qual arquivo especial podemos redirecionar a saída de um comando para simplesmente descartá-la, sem armazenar em lugar nenhum?",
  options:["/dev/zero","/dev/null","/dev/random","/dev/discard"], correct:1,
  explanation:"/dev/null é um arquivo especial que descarta qualquer dado escrito nele; pode ser escrito por qualquer usuário, mas nada pode ser recuperado dele." },

{ id:"103.4-07", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual opção do Bash, quando habilitada com 'set -o noclobber', impede que redirecionamentos de saída (>) sobrescrevam arquivos existentes?",
  options:["noclobber","nooverwrite","noredirect","safewrite"], correct:0,
  explanation:"set -o noclobber (ou set -C) impede que > sobrescreva um arquivo já existente, emitindo erro em vez disso; pode ser desativada com set +o noclobber (ou set +C)." },

{ id:"103.4-08", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Mesmo com a opção noclobber habilitada, qual operador de redirecionamento ainda permite escrever (anexar) dados a um arquivo existente?",
  options:["> (maior que simples)",">> (dois sinais de maior que)","< (menor que)","<< (here document)"], correct:1,
  explanation:"O operador >> (acréscimo/append) continua funcionando mesmo com noclobber habilitado, pois ele anexa dados sem sobrescrever o conteúdo existente." },

{ id:"103.4-09", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual operador de redirecionamento de entrada permite digitar um bloco de texto de várias linhas, terminando ao digitar sozinho um termo final como EOF?",
  options:["< (menor que simples)","<< (Here document)","<<< (Here string)","<> (entrada/saída combinada)"], correct:1,
  explanation:"<< (Here document) permite inserir múltiplas linhas de texto como entrada padrão, terminando quando uma linha contendo apenas o termo de fim (ex: EOF) é digitada." },

{ id:"103.4-10", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual é a diferença entre Here Document (<<) e Here String (<<<)?",
  options:["São idênticos em funcionalidade","Here Document permite múltiplas linhas terminadas por um marcador; Here String envia apenas uma única string/linha diretamente","Here String só funciona com números","Here Document é exclusivo do zsh"], correct:1,
  explanation:"O Here Document (<<) aceita múltiplas linhas de entrada até um termo de fim; o Here String (<<<) envia uma única string (entre aspas, se contiver espaços) diretamente para o stdin." },

{ id:"103.4-11", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Em um pipeline com o caractere |, em qual direção os dados fluem e o que é conectado?",
  options:["Da direita para a esquerda; conecta dois arquivos","Da esquerda para a direita; conecta a saída padrão do comando anterior à entrada padrão do comando seguinte","Não há fluxo de dados, apenas execução sequencial","Da esquerda para a direita; conecta apenas stderr"], correct:1,
  explanation:"O pipe (|) conecta a stdout do comando à esquerda diretamente à stdin do comando à direita, com o fluxo de dados da esquerda para a direita, e ambos os comandos iniciados simultaneamente." },

{ id:"103.4-12", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Por padrão, um pipe (|) captura qual(is) canal(is) de saída do comando à esquerda?",
  options:["Apenas stderr","Apenas stdout","Tanto stdout quanto stderr","Nenhum, apenas stdin"], correct:1,
  explanation:"Por padrão, o pipe só captura o stdout; para que o stderr também seja capturado por um pipe, ele precisa ser redirecionado para stdout primeiro (ex: comando 2>&1 | outro)." },

{ id:"103.4-13", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual comando permite exibir a saída de um pipeline na tela E, simultaneamente, salvá-la em um arquivo?",
  options:["dup","split","tee","fork"], correct:2,
  explanation:"tee envia sua entrada simultaneamente para a saída padrão (tela) e para um arquivo especificado; a opção -a anexa em vez de sobrescrever o arquivo." },

{ id:"103.4-14", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"No comando 'make 2>&1 | tee log.txt', por que o redirecionamento '2>&1' é necessário ANTES do pipe para tee capturar mensagens de erro?",
  options:["Não é necessário, tee sempre captura stderr","Porque, sem isso, apenas o stdout seria canalizado para tee; o stderr continuaria indo direto para a tela, sem ser capturado","Porque tee só aceita um argumento por vez","Porque make não gera stderr"], correct:1,
  explanation:"Como o pipe só captura stdout por padrão, é necessário primeiro redirecionar stderr para stdout (2>&1) para que ambos sejam canalizados juntos para o tee." },

{ id:"103.4-15", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"O que a substituição de comando, usando crases (`comando`) ou $(comando), faz no Bash?",
  options:["Executa o comando em segundo plano permanentemente","Substitui a expressão pelo conteúdo (stdout) gerado pela execução do comando","Cria um alias permanente para o comando","Impede a execução do comando, apenas exibindo seu texto"], correct:1,
  explanation:"A substituição de comando substitui `comando` (ou $(comando)) pela saída padrão (stdout) gerada pela execução daquele comando, podendo ser usada como argumento ou armazenada em variável." },

{ id:"103.4-16", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual comando armazena a saída de 'uname -o' na variável de shell chamada OS, usando substituição de comando?",
  options:["OS = uname -o","OS=$(uname -o)","SET OS uname -o","OS<-uname -o"], correct:1,
  explanation:"OS=$(uname -o) (sem espaços ao redor do =) executa uname -o e armazena sua saída padrão na variável OS; o mesmo efeito é obtido com crases: OS=`uname -o`." },

{ id:"103.4-17", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual utilitário usa o conteúdo recebido via stdin para construir e executar um comando, passando esse conteúdo como argumento(s) — útil quando substituição de comando simples não é apropriada?",
  options:["xargs","exec","pipe-run","argbuilder"], correct:0,
  explanation:"xargs lê dados da entrada padrão e os usa como argumentos para executar o comando especificado, sendo essencial em pipelines como 'find ... | xargs comando'." },

{ id:"103.4-18", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual opção do xargs limita a execução do comando a apenas N argumentos por vez, em vez de passar todos de uma só vez?",
  options:["-n N","-max N","-limit N","-batch N"], correct:0,
  explanation:"xargs -n N executa o comando passando apenas N argumentos por execução, em vez de agrupar todos os argumentos recebidos em uma única chamada." },

{ id:"103.4-19", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Por que é recomendável usar 'find ... -print0' junto com 'xargs -0' ao processar nomes de arquivo que podem conter espaços?",
  options:["Para acelerar a busca do find","Porque o caractere nulo usado como separador evita erros de análise de nomes de arquivo contendo espaços ou caracteres especiais","Porque -print0 é obrigatório em qualquer uso do find","Para reduzir o uso de memória do xargs"], correct:1,
  explanation:"-print0 usa o caractere nulo (em vez de espaço/nova linha) como separador entre nomes de arquivo, e xargs -0 interpreta esse separador corretamente, evitando que nomes com espaços sejam divididos incorretamente." },

{ id:"103.4-20", subtopic:"103.4", subtopicName:"Fluxos, pipes e redirecionamentos de saída",
  question:"Qual opção do xargs substitui um termo específico (em vez de sempre colocar os argumentos por último) pela entrada recebida, como em 'xargs -I PATH mv PATH ./'?",
  options:["-I termo","-R termo","-X termo","-P termo"], correct:0,
  explanation:"A opção -I termo do xargs permite definir onde o argumento recebido será inserido no comando, substituindo o 'termo' indicado, ao contrário do comportamento padrão de sempre adicionar o argumento ao final." },

];
