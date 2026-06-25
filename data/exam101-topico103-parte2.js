// LPIC-1 Exame 101 — Tópico 103: Comandos GNU e Unix (PARTE 2: 103.5-103.8)
// Peso oficial: 103.5=4, 103.6=2, 103.7=3, 103.8=3 (subtotal=12 da parte 2; tópico completo=26)
const EXAM101_TOPICO103_PARTE2 = [

// ===================== 103.5 — Criar, monitorar e finalizar processos (peso 4) =====================
{ id:"103.5-01", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"O que é um 'job' (trabalho), no contexto de controle de jobs do shell?",
  options:["Qualquer processo do sistema, mesmo os iniciados no boot","Um processo iniciado interativamente em um terminal, enviado para segundo plano ou suspenso, e ainda não finalizado","Um script cron agendado","Um daemon do systemd"], correct:1,
  explanation:"Jobs são processos iniciados interativamente através de um terminal, que foram enviados para o segundo plano ou suspensos, mas ainda não finalizaram a execução." },

{ id:"103.5-02", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Ao pressionar Ctrl+Z durante a execução de um comando em primeiro plano, o que ocorre?",
  options:["O processo é encerrado permanentemente","O processo é suspenso (Stopped) e o controle do terminal retorna ao shell","O processo é enviado automaticamente para segundo plano em execução","O terminal é fechado"], correct:1,
  explanation:"Ctrl+Z suspende (pausa) o processo em primeiro plano, devolvendo o prompt ao usuário; o processo pode depois ser retomado com fg ou bg." },

{ id:"103.5-03", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando traz um job suspenso ou em segundo plano de volta ao primeiro plano?",
  options:["bg","fg","jobs -f","resume"], correct:1,
  explanation:"fg %n (foreground) move o job especificado para o primeiro plano, tornando-o o job atual." },

{ id:"103.5-04", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando envia um job suspenso para continuar sua execução em segundo plano?",
  options:["bg","fg","resume &","continue"], correct:0,
  explanation:"bg %n (background) retoma a execução de um job suspenso, mas o mantém em segundo plano, liberando o terminal." },

{ id:"103.5-05", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"No símbolo de especificação de job '%-', a que job isso se refere?",
  options:["Ao job atual","Ao job anterior (o que era o job atual antes do job atual presente)","A todos os jobs","A nenhum job, é um erro de sintaxe"], correct:1,
  explanation:"%- refere-se ao job anterior (o que era %+ antes do job atual mais recente); %+ (ou %%) refere-se ao job atual." },

{ id:"103.5-06", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Diferente de fg e bg, o comando kill exige obrigatoriamente o quê como argumento?",
  options:["Nenhum argumento, sempre afeta o job atual por padrão","Uma especificação de job ou PID; ele nunca age sobre um job padrão implícito","O nome do usuário proprietário","O caminho absoluto do executável"], correct:1,
  explanation:"Diferente de fg/bg, que agem sobre o job atual quando nenhum argumento é informado, o comando kill sempre exige uma especificação de job (ou PID) explícita." },

{ id:"103.5-07", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando permite que um processo em segundo plano continue em execução mesmo após o encerramento (logout) da sessão que o iniciou?",
  options:["bg --persist","nohup COMANDO &","detach COMANDO","screen --keep COMANDO"], correct:1,
  explanation:"nohup ('no hangup') desvincula o processo da sessão, permitindo que continue executando mesmo depois que o usuário se desconectar; por padrão, a saída vai para o arquivo nohup.out." },

{ id:"103.5-08", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Por padrão, para qual arquivo o nohup redireciona stdout e stderr de um comando, caso não seja especificado outro destino?",
  options:["/dev/null","nohup.out, no diretório atual","/var/log/nohup.log","~/.nohup_history"], correct:1,
  explanation:"Por padrão, nohup salva stdout e stderr no arquivo nohup.out, criado no diretório de trabalho atual, a menos que outro destino seja explicitamente especificado." },

{ id:"103.5-09", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando executa um programa repetidamente a cada intervalo de tempo (2 segundos por padrão), permitindo observar mudanças na saída ao longo do tempo?",
  options:["repeat","watch","loop","cron -i"], correct:1,
  explanation:"watch COMANDO executa o comando periodicamente (2 segundos por padrão, ajustável com -n) e exibe sua saída atualizada continuamente, até ser interrompido com Ctrl+C." },

{ id:"103.5-10", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando descobre rapidamente o PID de um processo, fornecendo seu nome, como em 'pgrep sleep'?",
  options:["pgrep","pkill","pidlist","procid"], correct:0,
  explanation:"pgrep <nome> retorna o(s) PID(s) de processos cujo nome corresponde ao padrão fornecido; pidof tem função similar." },

{ id:"103.5-11", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual é a diferença entre pkill/killall e o comando kill tradicional?",
  options:["São idênticos em tudo","pkill e killall eliminam processos pelo NOME, enquanto kill exige um PID (ou job ID) específico","killall só funciona como root","pkill não pode enviar sinais, apenas kill pode"], correct:1,
  explanation:"pkill e killall permitem encerrar processos pelo nome (eliminando até múltiplas instâncias de uma vez com killall), enquanto kill exige especificamente um PID ou ID de job." },

{ id:"103.5-12", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual sinal é enviado por padrão quando nenhum sinal é especificado nos comandos kill, pkill ou killall?",
  options:["SIGKILL (9)","SIGTERM (15)","SIGSTOP (19)","SIGHUP (1)"], correct:1,
  explanation:"Se nenhum sinal for especificado, SIGTERM (15) é enviado por padrão, solicitando o encerramento ordenado do processo." },

{ id:"103.5-13", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual sinal deve ser usado para forçar o encerramento de um processo 'rebelde' que não responde a SIGTERM?",
  options:["SIGKILL (9)","SIGSTOP (19)","SIGCONT (18)","SIGUSR1 (10)"], correct:0,
  explanation:"SIGKILL (sinal 9, ou -KILL) força o encerramento imediato do processo no nível do kernel, não podendo ser ignorado ou tratado pelo processo, ao contrário do SIGTERM." },

{ id:"103.5-14", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"No top, qual tecla deve ser pressionada para ordenar os processos por uso de memória?",
  options:["M","N","T","P"], correct:0,
  explanation:"A tecla M ordena os processos por uso de memória; N ordena por PID, T por tempo de execução e P por uso de CPU (padrão)." },

{ id:"103.5-15", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Na saída do top, o que significa um processo no estado 'Z' (zombie)?",
  options:["O processo está usando 100% da CPU","O processo concluiu a execução, mas sua entrada ainda não foi removida da tabela de processos pelo processo pai","O processo está corrompido e precisa ser reiniciado","O processo está aguardando entrada do teclado"], correct:1,
  explanation:"Um processo zumbi (Z) já terminou sua execução, mas sua estrutura de dados permanece na tabela de processos até que o processo pai a remova (faça o 'reap')." },

{ id:"103.5-16", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Na saída de 'top', o que representa a coluna 'NI'?",
  options:["O número de threads do processo","O valor nice do processo (prioridade configurável pelo usuário)","O número de núcleos usados","O nível de criticidade do processo no kernel"], correct:1,
  explanation:"NI exibe o valor nice configurado para o processo; valores mais baixos indicam maior prioridade de CPU em relação a outros processos." },

{ id:"103.5-17", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"No comando 'ps aux' (estilo BSD), o que significam as opções a, u e x combinadas?",
  options:["a=todos os processos com tty, u=formato orientado ao usuário, x=processos sem tty","a=ativos, u=usuário root, x=excluídos","a=alfabético, u=único, x=extra","a=async, u=update, x=exit"], correct:0,
  explanation:"No estilo BSD, 'a' mostra processos vinculados a um terminal, 'u' exibe em formato orientado ao usuário (com %CPU, %MEM etc.) e 'x' mostra também os processos sem terminal associado." },

{ id:"103.5-18", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual comando estático (snapshot, não dinâmico) exibe uma listagem dos processos em execução no sistema, em contraste com o monitoramento dinâmico do top?",
  options:["ps","htop","watch ps","free"], correct:0,
  explanation:"ps exibe um instantâneo (snapshot) estático dos processos no momento da execução, enquanto top atualiza a exibição dinamicamente em tempo real." },

{ id:"103.5-19", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Qual é a diferença fundamental entre os multiplexadores de terminal GNU Screen e tmux em relação à arquitetura?",
  options:["Não há diferença, são o mesmo programa com nomes diferentes","tmux usa um modelo cliente-servidor, permitindo que sessões sejam compartilhadas por múltiplos clientes; screen tem uma arquitetura mais simples","Screen só funciona remotamente via SSH","tmux não suporta múltiplas janelas"], correct:1,
  explanation:"O tmux foi projetado com um modelo cliente-servidor, no qual um servidor gerencia sessões que podem ser anexadas por vários clientes simultaneamente, uma diferença notável em relação ao screen." },

{ id:"103.5-20", subtopic:"103.5", subtopicName:"Criar, monitorar e finalizar processos",
  question:"Quais são, respectivamente, as combinações de teclas de prefixo de comando padrão do GNU Screen e do tmux?",
  options:["Ctrl+a (screen) e Ctrl+b (tmux)","Ctrl+b (screen) e Ctrl+a (tmux)","Ctrl+t para ambos","Alt+s (screen) e Alt+t (tmux)"], correct:0,
  explanation:"O prefixo de comando padrão do GNU Screen é Ctrl+a; no tmux, é Ctrl+b. Ambos exigem que esse prefixo seja pressionado antes de qualquer comando de controle." },

// ===================== 103.6 — Modificar a prioridade de execução de um processo (peso 2) =====================
{ id:"103.6-01", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual é o intervalo de valores nice que um processo normal pode ter no Linux?",
  options:["De 0 a 100","De -20 (mais prioridade) a 19 (menos prioridade)","De 1 a 10","De -100 a 100"], correct:1,
  explanation:"Os valores nice variam de -20 (menos 'cortês', maior prioridade) a 19 (mais 'cortês', menor prioridade); o padrão para um novo processo é 0." },

{ id:"103.6-02", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Quem pode diminuir o valor nice de um processo para um número NEGATIVO (aumentando sua prioridade acima do padrão)?",
  options:["Qualquer usuário comum","Somente o usuário root","Apenas o próprio dono do processo, independente de privilégios","Nenhum usuário, é um valor fixo pelo kernel"], correct:1,
  explanation:"Apenas o superusuário (root) tem permissão para diminuir o valor nice de um processo para menos de zero, aumentando sua prioridade de execução." },

{ id:"103.6-03", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual comando inicia um novo processo com uma prioridade (valor nice) diferente da padrão, como em 'nice -n 15 tar czf backup.tar.gz /home'?",
  options:["priority","nice","renice","schedule"], correct:1,
  explanation:"nice -n VALOR COMANDO inicia o comando especificado já com o valor nice indicado, em vez do valor padrão (0)." },

{ id:"103.6-04", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Sem a opção -n, qual valor nice o comando 'nice' atribui por padrão a um processo recém-iniciado?",
  options:["0","5","10","20"], correct:2,
  explanation:"Sem especificar -n, o comando nice altera o valor nice padrão para 10 (em vez de manter o 0 herdado normalmente)." },

{ id:"103.6-05", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual comando altera o valor nice de um processo JÁ EM EXECUÇÃO, identificado pelo PID?",
  options:["nice -p PID","renice VALOR -p PID","prio --set VALOR PID","reschedule PID VALOR"], correct:1,
  explanation:"renice VALOR -p PID altera a prioridade de um processo já em execução; diferente de nice, que só se aplica ao iniciar um novo processo." },

{ id:"103.6-06", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual opção do renice permite alterar o valor nice de TODOS os processos pertencentes a um determinado usuário?",
  options:["-u USUARIO","-g GRUPO","-p PID","-a"], correct:0,
  explanation:"renice VALOR -u USUARIO altera a prioridade de todos os processos pertencentes àquele usuário; -g GRUPO faz o mesmo para processos de um grupo específico." },

{ id:"103.6-07", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Dentro do programa top, qual tecla permite alterar (renice) o valor nice de um processo interativamente?",
  options:["k","r","n","p"], correct:1,
  explanation:"A tecla r dentro do top solicita o PID do processo e, em seguida, o novo valor nice a ser atribuído (renice interativo); k é usado para enviar um sinal de encerramento ao processo." },

{ id:"103.6-08", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"As prioridades estáticas no Linux variam de 0 a 139. Qual faixa é reservada para processos em tempo real?",
  options:["De 100 a 139","De 0 a 99","De 0 a 19","De 120 a 139"], correct:1,
  explanation:"As prioridades estáticas de 0 a 99 são reservadas para processos em tempo real; de 100 a 139 são atribuídas a processos normais (39 níveis de prioridade)." },

{ id:"103.6-09", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual é o valor de prioridade estática padrão (default) de um processo normal recém-criado, antes de qualquer ajuste de valor nice?",
  options:["0","100","120","139"], correct:2,
  explanation:"A prioridade padrão para processos normais é 120 (correspondente a um valor nice de 0); pode variar entre 100 e 139 conforme o valor nice aplicado." },

{ id:"103.6-10", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Em qual arquivo dentro de /proc/PID/ é possível consultar a prioridade estática (campo 'prio') de um processo específico?",
  options:["/proc/PID/status","/proc/PID/sched","/proc/PID/stat","/proc/PID/priority"], correct:1,
  explanation:"O arquivo /proc/PID/sched contém, entre outras informações, a linha 'prio' com o valor de prioridade estática atual do processo." },

{ id:"103.6-11", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"A coluna PRI exibida por 'ps -el' usa uma escala diferente da do arquivo /proc/PID/sched. Como se obtém o valor real de prioridade a partir do PRI exibido pelo ps?",
  options:["Multiplicando por 2","Subtraindo 40 do valor exibido","Somando 40 ao valor exibido","Dividindo por 10"], correct:2,
  explanation:"Por razões históricas, o ps exibe prioridades na faixa de -40 a 99; para obter o valor real (escala 0-139), soma-se 40 ao valor exibido (ex: 80 + 40 = 120)." },

{ id:"103.6-12", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"O que significa, na saída de 'ps -el' ou 'top', um processo exibir prioridade com o valor 'rt' (ou negativo no top)?",
  options:["O processo está com erro crítico","O processo é um processo em tempo real, com prioridade superior a qualquer processo normal","O processo está hibernando","O processo está usando memória swap"], correct:1,
  explanation:"'rt' indica um processo sob política de agendamento em tempo real, que sempre tem prioridade sobre processos normais (não-tempo-real)." },

{ id:"103.6-13", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Por que o Linux é descrito como um sistema operacional 'multitarefa preventivo' (preemptive)?",
  options:["Porque impede a execução de mais de um processo por vez","Porque um processo em execução pode ser interrompido e devolvido à fila para que um processo de maior prioridade assuma o controle da CPU, mesmo sem uma chamada de sistema","Porque previne automaticamente falhas de hardware","Porque todos os processos têm a mesma prioridade fixa"], correct:1,
  explanation:"Em um sistema preventivo, o agendador pode interromper (preemptar) um processo em execução para dar lugar a um processo de maior prioridade, mesmo que o processo atual não tenha feito uma chamada de sistema." },

{ id:"103.6-14", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Um administrador tenta executar 'renice -10 21704' como usuário comum e recebe 'Permission denied'. Qual é a causa mais provável?",
  options:["O PID não existe","Apenas o root pode definir valores nice negativos, e o comando foi executado sem privilégios elevados","O processo já está finalizado","O valor -10 é inválido para renice"], correct:1,
  explanation:"Como apenas o root pode diminuir o valor nice para menos de zero, a tentativa de um usuário comum de definir um valor negativo resulta em erro de permissão." },

{ id:"103.6-15", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Em relação à classificação de processos por uso de CPU usando 'ps --sort', qual sinalizador classificaria em ordem CRESCENTE pelo uso de %CPU?",
  options:["--sort=-pcpu","--sort=pcpu","--sort=cpu+","--sort=asc:pcpu"], correct:1,
  explanation:"ps --sort=pcpu ordena em ordem crescente pelo uso de CPU; para ordem decrescente, usa-se o prefixo de menos: --sort=-pcpu." },

{ id:"103.6-16", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Qual é a diferença entre 'política de programação' (scheduling policy) e 'prioridade de programação' (scheduling priority) de um processo no Linux?",
  options:["São termos sinônimos sem diferença","A política define o tipo de agendamento (tempo real ou normal); a prioridade é o valor numérico usado dentro dessa política para ordenar a execução","A política é definida pelo usuário; a prioridade é fixa pelo kernel","Apenas processos root têm política de programação"], correct:1,
  explanation:"A política de programação determina se o processo segue regras de tempo real ou normais; a prioridade de programação é o valor numérico que, dentro dessa política, determina a ordem relativa de execução." },

{ id:"103.6-17", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Um processo com valor nice 19 terá, em geral, qual comportamento em relação a outros processos do sistema?",
  options:["Será sempre o primeiro a ser executado","Cederá a vez a praticamente todos os outros processos normais, pois tem a menor prioridade possível dentro da faixa nice","Será automaticamente promovido a tempo real","Será encerrado pelo kernel após 19 segundos"], correct:1,
  explanation:"Um valor nice de 19 (o mais 'cortês' possível) faz com que o processo cada prioridade a quase todos os outros processos normais, recebendo menos tempo de CPU." },

{ id:"103.6-18", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Para reduzir o impacto de um processo de backup pesado sobre o desempenho geral do servidor, qual comando seria mais apropriado para iniciá-lo com BAIXA prioridade?",
  options:["nice -n -15 tar czf backup.tar.gz /dados","nice -n 19 tar czf backup.tar.gz /dados","renice 0 tar czf backup.tar.gz /dados","priority low tar czf backup.tar.gz /dados"], correct:1,
  explanation:"nice -n 19 inicia o processo com a menor prioridade possível (mais 'cortês'), minimizando seu impacto sobre outros processos críticos do sistema, ideal para tarefas de backup em segundo plano." },

{ id:"103.6-19", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"O agendador do Linux trata processo e thread de maneira intercambiável em qual contexto, segundo o material de estudo?",
  options:["Apenas em sistemas de 32 bits","No contexto do agendamento de qual unidade de execução assumirá o controle da CPU","Apenas em containers Docker","Nunca, são conceitos sempre distintos"], correct:1,
  explanation:"O agendador decide qual thread da fila será executada; como um processo pode ter múltiplas threads independentes, processo e thread são tratados como termos intercambiáveis nesse contexto específico de agendamento." },

{ id:"103.6-20", subtopic:"103.6", subtopicName:"Modificar a prioridade de execução de um processo",
  question:"Comparado a 'top', o que a coluna PR exibida em 'top' representa exatamente?",
  options:["O valor nice do processo diretamente","A prioridade dinâmica do processo, calculada pelo kernel com base no valor nice e outros fatores","O número de threads ativas","A porcentagem de CPU usada"], correct:1,
  explanation:"A coluna PR no top exibe a prioridade efetiva (dinâmica) do processo, calculada internamente pelo kernel, sendo distinta da coluna NI, que mostra apenas o valor nice configurado." },

// ===================== 103.7 — Procurar em arquivos de texto usando expressões regulares (peso 3) =====================
{ id:"103.7-01", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Em uma expressão regular, o que o caractere '.' (ponto) representa?",
  options:["O caractere literal ponto, sempre","Qualquer caractere único (exceto, em alguns casos, nova linha)","O fim da linha","Zero ou mais ocorrências do caractere anterior"], correct:1,
  explanation:"O ponto (.) em expressões regulares corresponde a QUALQUER caractere único, sendo um dos átomos mais básicos e usados." },

{ id:"103.7-02", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Quais são os dois caracteres de 'âncora' que representam, respectivamente, o início e o fim de uma linha em uma expressão regular?",
  options:["* e $","^ e $","# e !","< e >"], correct:1,
  explanation:"O acento circunflexo (^) ancora o início da linha e o cifrão ($) ancora o final da linha; ambos são literais quando não estão nessas posições especiais." },

{ id:"103.7-03", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"A expressão regular '[^1b]' corresponde a quê?",
  options:["Apenas aos caracteres 1 ou b","A qualquer caractere ÚNICO que NÃO seja 1 nem b","Ao início da linha seguido por 1 ou b","A uma string vazia"], correct:1,
  explanation:"Quando uma expressão de colchetes começa com ^, ela representa negação: corresponde a qualquer caractere que NÃO esteja na lista entre colchetes." },

{ id:"103.7-04", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual classe de caracteres POSIX representa qualquer dígito de 0 a 9?",
  options:["[:alpha:]","[:digit:]","[:alnum:]","[:upper:]"], correct:1,
  explanation:"[:digit:] representa exclusivamente os dígitos numéricos (0-9); [:alpha:] representa letras e [:alnum:] representa letras e dígitos combinados." },

{ id:"103.7-05", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Em uma Expressão Regular Estendida (ERE), o quantificador '+' significa o quê?",
  options:["Zero ou uma ocorrência do átomo anterior","Uma ou mais ocorrências do átomo anterior","Exatamente uma ocorrência","Zero ocorrências"], correct:1,
  explanation:"O quantificador + em ERE indica uma ou mais ocorrências consecutivas do átomo anterior; em ER básica (BRE), + é literal a menos que escapado com \\+." },

{ id:"103.7-06", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual é a diferença fundamental entre Expressões Regulares Básicas (BRE) e Estendidas (ERE) em relação aos caracteres +, ? e |?",
  options:["Não há diferença, ambas funcionam identicamente","Em ERE, esses caracteres têm significado especial diretamente; em BRE, são literais a menos que precedidos por barra invertida (\\+, \\?, \\|)","Em BRE eles são proibidos","Em ERE esses caracteres não existem"], correct:1,
  explanation:"Em ERE, +, ? e | já possuem significado especial por padrão; em BRE, esses mesmos caracteres são tratados literalmente, a menos que sejam escapados com barra invertida." },

{ id:"103.7-07", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"O que a expressão regular com chaves '{2,4}' aplicada a um átomo significa?",
  options:["O átomo deve aparecer exatamente 2 vezes ou exatamente 4 vezes","O átomo deve aparecer no mínimo 2 e no máximo 4 vezes","O átomo deve aparecer entre as posições 2 e 4 da linha","O átomo é opcional, aparecendo de 2 a 4 linhas adiante"], correct:1,
  explanation:"{i,j} especifica que o átomo deve ocorrer no mínimo i vezes e no máximo j vezes consecutivamente; por exemplo, xyz{2,4} corresponde a xy seguido de 2 a 4 ocorrências de z." },

{ id:"103.7-08", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Em uma Expressão Regular Estendida, o caractere | (pipe) é usado para qual finalidade?",
  options:["Redirecionar a saída para outro comando, como no shell","Criar uma alternância (branch): a expressão corresponde a qualquer uma das alternativas separadas por ele","Repetir o átomo anterior indefinidamente","Indicar fim de linha"], correct:1,
  explanation:"O | em ERE cria uma alternância, fazendo a expressão corresponder a qualquer uma das partes separadas por ele (ex: 'he|him' corresponde a 'he' OU 'him')." },

{ id:"103.7-09", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Em ERE, ao usar parênteses como em '([[:digit:]])\\1', o que \\1 representa?",
  options:["O literal número 1","Uma referência (backreference) ao texto capturado pela primeira subexpressão entre parênteses","O primeiro caractere da linha","Sempre o dígito zero"], correct:1,
  explanation:"\\1 é uma referência (backreference) ao conteúdo capturado pela primeira subexpressão entre parênteses; \\2, \\3 etc. referenciam subexpressões adicionais, em ordem." },

{ id:"103.7-10", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual opção do comando find permite testar cada caminho de arquivo encontrado contra uma expressão regular completa?",
  options:["-name","-regex","-pattern","-grep"], correct:1,
  explanation:"find ... -regex 'EXPRESSAO' testa o caminho completo de cada item contra a expressão regular fornecida; -iregex faz o mesmo, ignorando maiúsculas/minúsculas." },

{ id:"103.7-11", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Por padrão, qual tipo de expressão regular o find utiliza com a opção -regex, e como habilitar o suporte a ERE (POSIX estendida)?",
  options:["ERE por padrão; não há como mudar","BRE (basicamente o tipo padrão findutils-default); habilita-se ERE com -regextype posix-extended","Perl-regex por padrão; desabilita-se com --no-perl","Nenhuma, find não suporta expressões regulares"], correct:1,
  explanation:"O tipo padrão usado pelo find é findutils-default (um clone de BRE); para usar sintaxe ERE, é necessário adicionar a opção -regextype posix-extended (ou egrep)." },

{ id:"103.7-12", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"O comando egrep é equivalente a qual outro comando/opção?",
  options:["grep -F","grep -E (habilitando expressões regulares estendidas)","grep -v","grep -c"], correct:1,
  explanation:"egrep é equivalente a grep -E, habilitando o suporte a Expressões Regulares Estendidas (ERE), como alternâncias (|) sem necessidade de escape." },

{ id:"103.7-13", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"O comando fgrep é equivalente a 'grep -F' e tem qual comportamento especial?",
  options:["Busca apenas em arquivos compactados","Trata o padrão de busca como texto LITERAL, sem interpretar caracteres especiais de expressão regular","Funciona apenas com arquivos binários","É mais lento que o grep comum, mas mais preciso"], correct:1,
  explanation:"fgrep (grep -F, de 'fixed') trata a busca como texto literal/fixo, ignorando qualquer significado especial de caracteres de expressão regular como . ou $." },

{ id:"103.7-14", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual opção do grep exibe apenas a contagem total de linhas correspondentes, em vez das próprias linhas?",
  options:["-c ou --count","-n ou --line-number","-l ou --files-with-matches","-o ou --only-matching"], correct:0,
  explanation:"grep -c (--count) exibe apenas o número de linhas correspondentes encontradas, em vez de exibir o conteúdo das linhas." },

{ id:"103.7-15", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual opção do grep exibe também o nome do arquivo junto com cada linha correspondente, útil quando combinado com find -exec sobre arquivos individuais?",
  options:["-H ou --with-filename","-n ou --line-number","-f ou --file","-c ou --count"], correct:0,
  explanation:"grep -H (--with-filename) força a exibição do nome do arquivo antes de cada linha correspondente, mesmo quando apenas um arquivo é processado por vez (como em find -exec)." },

{ id:"103.7-16", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual opção do grep exibe um número N de linhas de contexto antes E depois de cada linha correspondente?",
  options:["-A N (apenas depois)","-B N (apenas antes)","-C N ou --context=N (antes e depois)","-X N"], correct:2,
  explanation:"grep -C N (--context=N) exibe N linhas de contexto tanto antes quanto depois de cada correspondência; -A N e -B N mostram contexto apenas depois ou antes, respectivamente." },

{ id:"103.7-17", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"No sed, qual instrução exclui as linhas correspondentes a um endereço, como em '1,7d'?",
  options:["x (exchange)","p (print)","d (delete)","s (substitute)"], correct:2,
  explanation:"A instrução d do sed exclui as linhas correspondentes ao endereço especificado (número de linha, intervalo ou expressão regular) do fluxo de saída." },

{ id:"103.7-18", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Na instrução sed 's/hda/sda/g', qual a função do sinalizador 'g' ao final?",
  options:["Executa a substituição apenas na primeira linha do arquivo","Substitui TODAS as ocorrências de 'hda' em cada linha, não apenas a primeira","Ignora maiúsculas e minúsculas","Reverte a substituição (volta sda para hda)"], correct:1,
  explanation:"Sem o sinalizador g, sed substitui apenas a PRIMEIRA ocorrência por linha; com g (global), todas as ocorrências na linha são substituídas." },

{ id:"103.7-19", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"No editor sed, como subexpressões entre parênteses devem ser escritas em uma Expressão Regular Básica (BRE), diferente da sintaxe usada em ERE?",
  options:["Da mesma forma, com ( e ) diretamente","Escapadas como \\( e \\), já que parênteses sozinhos são literais em BRE","Usando chaves { e } em vez de parênteses","BRE não suporta subexpressões de forma alguma"], correct:1,
  explanation:"Em BRE (usada por padrão pelo sed), os parênteses de agrupamento devem ser escapados como \\( e \\); sem o escape, são tratados como caracteres literais." },

{ id:"103.7-20", subtopic:"103.7", subtopicName:"Procurar em arquivos de texto usando expressões regulares",
  question:"Qual comando exibiria o conteúdo de /etc/services, removendo todas as linhas de comentário (que começam com #)?",
  options:["grep '^#' /etc/services","grep -v '^#' /etc/services","sed '^#' /etc/services","cut -d# /etc/services"], correct:1,
  explanation:"grep -v '^#' /etc/services exibe todas as linhas que NÃO começam com #, efetivamente removendo as linhas de comentário da saída." },

// ===================== 103.8 — Edição básica de arquivos com o vi (peso 3) =====================
{ id:"103.8-01", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Quais são os dois modos de operação mais comuns do editor vi?",
  options:["Modo gráfico e modo texto","Modo de inserção e modo normal (comando)","Modo leitura e modo escrita","Modo rápido e modo seguro"], correct:1,
  explanation:"O vi opera principalmente em modo normal (de comando, padrão ao abrir) e modo de inserção (onde o texto digitado aparece diretamente na tela)." },

{ id:"103.8-02", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual tecla, no modo de inserção do vi, retorna ao modo normal?",
  options:["Enter","Tab","Esc","Ctrl+C"], correct:2,
  explanation:"A tecla Esc encerra o modo de inserção e retorna ao modo normal, o modo padrão do vi onde os comandos de navegação e edição são interpretados." },

{ id:"103.8-03", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"No modo normal do vi, quais teclas movem o cursor para esquerda, baixo, cima e direita, respectivamente (teclas de navegação clássicas do vi)?",
  options:["a, s, w, d","h, j, k, l","z, x, c, v","1, 2, 3, 4"], correct:1,
  explanation:"As teclas h (esquerda), j (baixo), k (cima) e l (direita) são as teclas clássicas de navegação do vi, úteis quando as setas do teclado não estão disponíveis ou são inconvenientes." },

{ id:"103.8-04", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"No modo normal do vi, quais comandos movem o cursor para o início e o fim do documento, respectivamente?",
  options:["0 e $","( e )","1G e G","{ e }"], correct:2,
  explanation:"1G (ou apenas G precedido por 1) move para a primeira linha do documento; G (sozinho) move para a última linha. 0 e $ movem para início/fim da LINHA atual, não do documento." },

{ id:"103.8-05", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Quais comandos do modo normal do vi movem o cursor para o início e o fim da LINHA atual?",
  options:["0 e $","G e 1G","( e )","i e a"], correct:0,
  explanation:"0 move o cursor para o início da linha atual; $ move para o final da linha atual." },

{ id:"103.8-06", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual é a diferença entre os comandos 'i' e 'a' no modo normal do vi?",
  options:["São idênticos","'i' entra no modo de inserção ANTES da posição do cursor; 'a' entra DEPOIS da posição atual","'i' insere uma linha; 'a' insere um caractere","'i' é para iniciantes; 'a' é avançado"], correct:1,
  explanation:"'i' (insert) inicia a inserção de texto antes da posição atual do cursor; 'a' (append) inicia a inserção imediatamente após a posição atual." },

{ id:"103.8-07", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual comando do modo normal do vi adiciona uma NOVA LINHA abaixo da linha atual e já entra em modo de inserção nela?",
  options:["O (maiúsculo)","o (minúsculo)","n","Enter"], correct:1,
  explanation:"'o' (minúsculo, 'open below') cria uma nova linha abaixo da atual e entra em modo de inserção nela; 'O' (maiúsculo) faz o mesmo, mas acima da linha atual." },

{ id:"103.8-08", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"No modo normal do vi, qual comando copia ('arranca', yank) a linha inteira atual, sem removê-la?",
  options:["dd","yy","cc","xx"], correct:1,
  explanation:"yy (yank line) copia a linha atual para o registro padrão sem excluí-la; dd, por outro lado, exclui (e também copia) a linha." },

{ id:"103.8-09", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Após copiar texto com 'yy' no vi, qual comando cola o conteúdo copiado APÓS a posição/linha atual?",
  options:["P (maiúsculo)","p (minúsculo)","v","u"], correct:1,
  explanation:"'p' (minúsculo, 'put') cola o conteúdo copiado/excluído após a posição atual; 'P' (maiúsculo) cola antes da posição atual." },

{ id:"103.8-10", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"O que o comando '3yy' faz no modo normal do vi?",
  options:["Copia apenas a terceira linha do documento","Copia a linha atual mais as duas linhas seguintes (total de 3 linhas)","Cola o conteúdo copiado 3 vezes","Abre 3 novas linhas vazias"], correct:1,
  explanation:"Quando um comando do vi é precedido por um número, ele é repetido aquele número de vezes; 3yy copia a linha atual e as duas seguintes, totalizando 3 linhas." },

{ id:"103.8-11", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual comando do vi desfaz a última ação realizada?",
  options:["z","u","Ctrl+Z","r"], correct:1,
  explanation:"A tecla 'u' (undo) no modo normal desfaz a última alteração feita no documento; Ctrl+R refaz (redo) a ação desfeita." },

{ id:"103.8-12", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual sequência de comandos do vi fecha o editor SALVANDO as alterações feitas?",
  options:[":q!","ZZ ou :wq","ZQ","u + Esc"], correct:1,
  explanation:"ZZ (no modo normal) ou o comando de dois-pontos :wq salvam as alterações e encerram o vi; ZQ ou :q! descartam as alterações antes de sair." },

{ id:"103.8-13", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual comando de dois-pontos do vi força a saída do editor SEM salvar nenhuma alteração?",
  options:[":w","ZZ",":q!","wq"], correct:2,
  explanation:":q! força a saída do vi descartando todas as alterações não salvas; ZQ tem o mesmo efeito a partir do modo normal sem dois-pontos." },

{ id:"103.8-14", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual comando de dois-pontos do vi substitui todas as ocorrências de uma expressão regular por outro texto na linha atual, com sintaxe similar ao sed?",
  options:[":s/REGEX/TEXTO/g",":replace REGEX TEXTO","%REGEX%TEXTO%",":sed REGEX TEXTO"], correct:0,
  explanation:":s/REGEX/TEXTO/g substitui todas as ocorrências da expressão regular pelo texto indicado, usando sintaxe similar ao comando s do sed." },

{ id:"103.8-15", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Para abrir o arquivo /etc/fstab diretamente na linha 9 ao iniciar o vi, qual comando deve ser usado?",
  options:["vi -l9 /etc/fstab","vi +9 /etc/fstab","vi --line=9 /etc/fstab","vi /etc/fstab:9"], correct:1,
  explanation:"vi +N ARQUIVO posiciona o cursor diretamente na linha N ao abrir o arquivo; vi + ARQUIVO (sem número) posiciona na última linha." },

{ id:"103.8-16", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"O vim (vi improved) é totalmente compatível com versões anteriores do vi, mas oferece quais recursos adicionais, segundo o material?",
  options:["Apenas suporte a temas visuais","Realce de sintaxe, desfazer/refazer multinível e edição de múltiplos documentos, entre outros","Apenas a capacidade de editar arquivos binários","Suporte exclusivo a teclado QWERTY"], correct:1,
  explanation:"O vim adiciona recursos como realce de sintaxe (syntax highlighting), undo/redo em múltiplos níveis e a capacidade de editar vários documentos simultaneamente, mantendo compatibilidade com o vi original." },

{ id:"103.8-17", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Qual variável de ambiente o Bash usa para determinar qual editor de texto deve ser aberto automaticamente em tarefas como 'crontab -e'?",
  options:["SHELL","TERM","EDITOR (ou VISUAL)","PATH"], correct:2,
  explanation:"O Bash consulta as variáveis de sessão EDITOR ou VISUAL para determinar qual editor de texto usar por padrão; export EDITOR=nano, por exemplo, define o nano como editor padrão." },

{ id:"103.8-18", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"Diferente do vi, no editor nano, como o texto digitado é tratado?",
  options:["É necessário entrar em um 'modo de inserção' especial primeiro, igual ao vi","Todas as teclas pressionadas são inseridas diretamente no documento, sem um modo de inserção separado","O nano não permite digitação direta, apenas comandos","O nano exige sintaxe de comandos de dois-pontos como o vi"], correct:1,
  explanation:"Ao contrário do vi (que tem modos distintos), no nano todo texto digitado é inserido diretamente no documento; comandos usam combinações com Ctrl ou Meta (Alt)." },

{ id:"103.8-19", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"O Emacs, além de ser um editor de texto, é descrito no material como o quê?",
  options:["Um simples visualizador de arquivos somente leitura","Um IDE completo, capaz de compilar, executar e testar programas, podendo até ser configurado como cliente de e-mail","Um gerenciador de pacotes alternativo","Uma ferramenta exclusiva de administração de rede"], correct:1,
  explanation:"O Emacs vai muito além de um editor simples: funciona como um IDE completo e pode até ser configurado como cliente de email, notícias ou RSS." },

{ id:"103.8-20", subtopic:"103.8", subtopicName:"Edição básica de arquivos com o vi",
  question:"No modo normal do vi, qual comando exclui o caractere sob o cursor?",
  options:["x","d","r","c"], correct:0,
  explanation:"A tecla 'x' exclui o caractere sob o cursor; 'd' inicia um comando de exclusão mais amplo (como dd para linha, ou combinado com movimento), 'r' substitui um caractere e 'c' altera." },

];
