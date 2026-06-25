// LPIC-1 Exame 101 — Tópico 104: Dispositivos, sistemas de arquivos Linux e padrão FHS (PARTE 2: 104.5-104.7)
// Peso oficial: 104.5=3, 104.6=2, 104.7=2 (subtotal=7 da parte 2; tópico completo=14)
const EXAM101_TOPICO104_PARTE2 = [

// ===================== 104.5 — Controlar permissões e propriedades de arquivos (peso 3) =====================
{ id:"104.5-01", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Na saída de 'ls -l', a string de permissões 'drwxrwxr-x' representa o quê?",
  options:["Um arquivo regular com permissões mistas","Um diretório (d) com rwx para o proprietário, rwx para o grupo e r-x para outros","Um link simbólico com todas as permissões","Um dispositivo de bloco sem permissões definidas"], correct:1,
  explanation:"O primeiro caractere 'd' indica diretório; os 9 caracteres seguintes são divididos em 3 grupos de 3 (proprietário, grupo, outros), representando rwx, rwx e r-x respectivamente." },

{ id:"104.5-02", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual opção do ls exibe informações sobre o PRÓPRIO diretório (como suas permissões), em vez de listar seu conteúdo?",
  options:["-l","-a","-d","-R"], correct:2,
  explanation:"ls -ld DIRETORIO exibe as informações do diretório em si (tipo, permissões, proprietário etc.), em vez de listar os arquivos contidos nele." },

{ id:"104.5-03", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Quais são os valores octais correspondentes, respectivamente, às permissões de leitura (r), escrita (w) e execução (x)?",
  options:["1, 2, 4","4, 2, 1","2, 4, 1","4, 1, 2"], correct:1,
  explanation:"r (read) = 4, w (write) = 2, x (execute) = 1. A soma desses valores compõe a permissão octal de cada classe (proprietário, grupo, outros)." },

{ id:"104.5-04", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Em um DIRETÓRIO, qual é a função específica da permissão de execução (x), diferente do seu efeito em arquivos regulares?",
  options:["Permite executar o diretório como um programa","Permite ENTRAR no diretório (mudar para ele com cd), mas não necessariamente listar seu conteúdo","É equivalente à permissão de leitura em diretórios","Não tem efeito algum em diretórios"], correct:1,
  explanation:"Em diretórios, a permissão x permite atravessar/entrar no diretório (necessária para cd ou para acessar arquivos dentro dele por caminho direto), mas não implica poder listar o conteúdo — isso requer a permissão r." },

{ id:"104.5-05", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Se um usuário possui apenas permissão de execução (x) em um diretório, mas não leitura (r), ele consegue executar um script dentro desse diretório, sabendo o nome exato do arquivo?",
  options:["Não, é impossível sem permissão de leitura no diretório","Sim, desde que tenha permissões de execução no próprio arquivo, mesmo sem poder listar o conteúdo do diretório","Sim, mas apenas se for o usuário root","Não, x sempre exige r no mesmo diretório"], correct:1,
  explanation:"A permissão x no diretório permite atravessá-lo; se o usuário souber o caminho exato do arquivo e tiver permissão de execução nele, pode executá-lo, mesmo sem poder listar (ls) o conteúdo do diretório." },

{ id:"104.5-06", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Quando o sistema verifica permissões para uma ação, em qual ORDEM ele avalia se o usuário é o proprietário, pertence ao grupo, ou é 'outro'?",
  options:["Outro, grupo, proprietário (do menos para o mais específico)","Proprietário, grupo, outro — e apenas o primeiro conjunto correspondente é aplicado","Todos os três conjuntos são somados","A ordem é aleatória, dependendo do sistema de arquivos"], correct:1,
  explanation:"O sistema verifica primeiro se o usuário é o proprietário (aplicando só essas permissões se for o caso); senão, verifica se pertence ao grupo; só então aplica as permissões de 'outros'. Apenas UM conjunto é aplicado, nunca uma combinação." },

{ id:"104.5-07", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"No modo SIMBÓLICO do chmod, o que o comando 'chmod g+w arquivo.txt' faz?",
  options:["Remove a permissão de escrita do grupo","Adiciona (concede) permissão de escrita ao grupo proprietário do arquivo","Define exatamente a permissão de escrita, removendo as demais do grupo","Adiciona permissão de escrita para todos (usuário, grupo e outros)"], correct:1,
  explanation:"No modo simbólico, g+w significa: para o grupo (g), conceda/adicione (+) a permissão de escrita (w), sem alterar as demais permissões já existentes." },

{ id:"104.5-08", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"No modo simbólico do chmod, qual é a diferença entre os operadores '+', '-' e '='?",
  options:["Não há diferença prática entre eles","'+' adiciona uma permissão sem afetar as outras; '-' remove; '=' define exatamente o conjunto especificado, substituindo o anterior","'+' é usado só para diretórios; '-' só para arquivos","'=' soma permissões; '+' as substitui"], correct:1,
  explanation:"'+' concede a permissão indicada mantendo as demais; '-' revoga a permissão indicada mantendo as demais; '=' define exatamente o conjunto especificado, sobrescrevendo qualquer permissão anterior daquela classe." },

{ id:"104.5-09", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual valor octal de 3 dígitos representa as permissões rw-r-----?",
  options:["640","604","460","406"], correct:0,
  explanation:"rw- (proprietário) = 6 (4+2), r-- (grupo) = 4, --- (outros) = 0, resultando no valor octal 640." },

{ id:"104.5-10", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual opção do chmod aplica a alteração de permissões RECURSIVAMENTE a todos os arquivos e subdiretórios dentro de um diretório?",
  options:["-a","-R","-r (minúsculo)","--deep"], correct:1,
  explanation:"chmod -R aplica a alteração de permissões recursivamente a um diretório e a todo seu conteúdo (arquivos e subdiretórios); deve ser usado com cautela." },

{ id:"104.5-11", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual comando altera o usuário E o grupo proprietários de um arquivo simultaneamente, com a sintaxe 'chown USUARIO:GRUPO arquivo'?",
  options:["chmod","chown","chgrp","chperm"], correct:1,
  explanation:"chown USUARIO:GRUPO ARQUIVO altera tanto o usuário quanto o grupo proprietários em um único comando; qualquer um dos dois pode ser omitido se não precisar ser alterado." },

{ id:"104.5-12", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Como alterar APENAS o grupo proprietário de um arquivo para 'students', sem alterar o usuário proprietário, usando chown?",
  options:["chown students arquivo.txt","chown :students arquivo.txt (ou chgrp students arquivo.txt)","chown -g students arquivo.txt","chown students: arquivo.txt"], correct:1,
  explanation:"chown :students arquivo.txt (com dois-pontos antes do nome do grupo, sem usuário) altera apenas o grupo; o mesmo resultado é obtido com o comando dedicado chgrp students arquivo.txt." },

{ id:"104.5-13", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Quem tem permissão para alterar a propriedade (usuário/grupo) de um arquivo usando chown?",
  options:["Qualquer usuário, mesmo que não seja o proprietário","Apenas o proprietário atual do arquivo ou o superusuário (root)","Apenas membros do grupo atual do arquivo","Qualquer usuário, desde que o arquivo tenha permissão 777"], correct:1,
  explanation:"Por padrão, apenas o root pode alterar a propriedade de um arquivo para outro usuário/grupo; tentar fazer isso sem privilégios resulta em erro 'Operation not allowed' (ou 'permitted')." },

{ id:"104.5-14", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual comando lista todos os grupos existentes no sistema, junto com seus GIDs e membros?",
  options:["groups","getent group","whoami --groups","cat /etc/users"], correct:1,
  explanation:"getent group consulta a base de dados de grupos do sistema (geralmente /etc/group), listando todos os grupos, seus GIDs e membros." },

{ id:"104.5-15", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual comando exibe a quais grupos um usuário específico pertence, como em 'groups carol'?",
  options:["whoami","groups USUARIO","getent passwd USUARIO","id -u USUARIO"], correct:1,
  explanation:"groups USUARIO exibe todos os grupos aos quais aquele usuário pertence; sem argumento, mostra os grupos do usuário atual." },

{ id:"104.5-16", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual comando, executável apenas como root, lista todos os MEMBROS de um determinado grupo, usando as opções -g e -l?",
  options:["groups -l","getent -m","groupmems -g GRUPO -l","members --group GRUPO"], correct:2,
  explanation:"groupmems -g GRUPO -l lista todos os membros do grupo especificado; este comando exige privilégios de root para ser executado." },

{ id:"104.5-17", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"O que o comando umask define, e qual comando exibe seu valor atual em formato simbólico?",
  options:["Define as permissões padrão para novos arquivos/diretórios; 'umask -S' exibe em formato simbólico","Define o limite de uso de disco por usuário; 'umask -d' exibe os limites","É um alias para chmod; não tem opções de exibição","Define o fuso horário padrão do sistema"], correct:0,
  explanation:"umask define a máscara que determina as permissões padrão de novos arquivos e diretórios criados pelo usuário; umask -S exibe o valor atual em notação simbólica (ex: u=rwx,g=rx,o=rx)." },

{ id:"104.5-18", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Com um umask padrão de 022, quais são as permissões resultantes para um NOVO ARQUIVO criado (a partir da base 666) e para um NOVO DIRETÓRIO (a partir da base 777)?",
  options:["666 para arquivo e 777 para diretório (sem alteração)","644 para arquivo e 755 para diretório","600 para arquivo e 700 para diretório","777 para ambos"], correct:1,
  explanation:"Com umask 022, subtraindo-se das bases 666 (arquivos) e 777 (diretórios) os bits definidos na máscara, obtém-se 644 (rw-r--r--) para arquivos e 755 (rwxr-xr-x) para diretórios." },

{ id:"104.5-19", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Por que, por padrão, novos ARQUIVOS nunca recebem permissão de execução automaticamente (mesmo com umask 000), diferentemente de diretórios?",
  options:["É uma limitação técnica do kernel","Por convenção de segurança/usabilidade: a permissão de execução de arquivos é definida explicitamente pelo criador (ex: scripts), pois nem todo arquivo deve ser executável por padrão","Arquivos nunca podem ter permissão x, é proibido pelo sistema","Apenas root pode tornar arquivos executáveis"], correct:1,
  explanation:"A base de permissão para novos arquivos é 666 (sem bit de execução), refletindo que a maioria dos arquivos (documentos, dados) não deve ser executável por padrão; diretórios usam base 777, já que x é necessário para navegação." },

{ id:"104.5-20", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual permissão especial, com valor octal 1 e representada por 't' nas permissões de outros, impede que usuários removam ou renomeiem arquivos de outros proprietários dentro de um diretório compartilhado (como /tmp)?",
  options:["SUID","SGID","Sticky Bit","ACL"], correct:2,
  explanation:"O Sticky Bit (valor octal 1, mostrado como 't' nas permissões de outros) impede que um usuário remova ou renomeie arquivos de outros proprietários em um diretório, mesmo tendo permissão de escrita nele — exatamente o comportamento usado em /tmp." },

{ id:"104.5-21", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual permissão especial, com valor octal 2, faz com que um ARQUIVO EXECUTÁVEL seja executado com os privilégios do GRUPO proprietário, em vez do grupo de quem o executa?",
  options:["SUID","SGID","Sticky Bit","Umask"], correct:1,
  explanation:"O SGID (Set Group ID, valor octal 2), quando aplicado a um arquivo executável, faz com que o processo seja executado com os privilégios do grupo proprietário do arquivo, e não do grupo do usuário que o executa." },

{ id:"104.5-22", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Quando o bit SGID é aplicado a um DIRETÓRIO (em vez de um arquivo), qual é seu efeito?",
  options:["Não tem efeito em diretórios","Faz com que novos arquivos/diretórios criados dentro dele herdem automaticamente o grupo proprietário do diretório pai, em vez do grupo padrão do usuário criador","Torna o diretório somente leitura para o grupo","Impede a criação de novos arquivos no diretório"], correct:1,
  explanation:"Em diretórios, o SGID faz com que todo novo arquivo ou subdiretório criado dentro dele herde o grupo proprietário do diretório pai, facilitando o compartilhamento colaborativo dentro de um grupo." },

{ id:"104.5-23", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual permissão especial, com valor octal 4, faz com que um arquivo executável rode com os privilégios do USUÁRIO PROPRIETÁRIO do arquivo, e se aplica apenas a arquivos (não a diretórios)?",
  options:["SUID","SGID","Sticky Bit","Setuid de grupo"], correct:0,
  explanation:"O SUID (Set User ID, valor octal 4) faz com que um executável rode com os privilégios do usuário proprietário do arquivo, independente de quem o executa; não tem efeito em diretórios." },

{ id:"104.5-24", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual comando chmod, em notação octal de 4 dígitos, define SUID, SGID e permissões 755 simultaneamente em um arquivo, como em 'test.sh'?",
  options:["chmod 4755 test.sh (apenas SUID)","chmod 6755 test.sh (SUID + SGID = 4+2)","chmod 1755 test.sh (apenas sticky bit)","chmod 7755 test.sh"], correct:1,
  explanation:"Para combinar SUID (4) e SGID (2), soma-se 4+2=6, resultando no quarto dígito octal 6; assim, chmod 6755 define SUID, SGID e as permissões 755 (rwxr-xr-x) ao mesmo tempo." },

{ id:"104.5-25", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Na saída de 'ls -l', como o SUID é representado visualmente nas permissões do PROPRIETÁRIO?",
  options:["Um 't' no lugar do x","Um 's' no lugar do x nas permissões de USUÁRIO","Um 's' no lugar do x nas permissões de GRUPO","Um 'S' maiúsculo sempre"], correct:1,
  explanation:"O SUID é representado por um 's' minúsculo substituindo o 'x' nas permissões do PROPRIETÁRIO (usuário); se não houvesse permissão x original, aparece um 'S' maiúsculo." },

{ id:"104.5-26", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Considerando o arquivo de dispositivo '/dev/sdb1' com tipo 'b' na saída de ls -l, o que essa letra 'b' representa?",
  options:["Um arquivo regular do tipo backup","Um dispositivo de BLOCO (block device), geralmente representando discos ou dispositivos de armazenamento","Um link simbólico quebrado (broken)","Um diretório binário"], correct:1,
  explanation:"O caractere 'b' indica um dispositivo de bloco (block device), tipicamente usado para representar discos e outros dispositivos de armazenamento, como /dev/sda ou /dev/sdb1." },

{ id:"104.5-27", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Qual letra, na primeira posição da saída de ls -l, identifica um dispositivo de CARACTERE (character device), como terminais e portas seriais?",
  options:["b","c","s","l"], correct:1,
  explanation:"A letra 'c' identifica dispositivos de caractere, usados para portas seriais e terminais, como /dev/ttyS0; 'b' é para dispositivos de bloco, 's' para sockets e 'l' para links simbólicos." },

{ id:"104.5-28", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Em uma listagem de chmod com umask definido como '027', quais seriam as permissões padrão resultantes para um novo ARQUIVO (base 666)?",
  options:["666","640","750","027"], correct:1,
  explanation:"Subtraindo a máscara 027 da base 666 (campo a campo): proprietário sem alteração (6), grupo 6-2=4, outros 6-7→0 (já que x não se aplica a arquivos, resulta em 0); o resultado é 640 (rw-r-----)." },

{ id:"104.5-29", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"O que ocorre se você tentar alterar a propriedade de um arquivo para um grupo ao qual você (usuário comum, não root) não pertence, usando chown ou chgrp?",
  options:["A operação sempre funciona, sem restrições","O sistema retorna um erro como 'Operation not permitted', já que usuários comuns só podem definir grupos aos quais já pertencem (e apenas root tem controle total)","O arquivo é automaticamente movido para /tmp","O comando funciona, mas apenas temporariamente"], correct:1,
  explanation:"Usuários comuns não podem atribuir a propriedade de um arquivo a um grupo ao qual não pertencem (e nunca podem alterar o usuário proprietário); essas operações sem privilégio resultam em erro de permissão." },

{ id:"104.5-30", subtopic:"104.5", subtopicName:"Controlar permissões e propriedades de arquivos",
  question:"Por que NUNCA se deve alterar as permissões de dispositivos de bloco, caractere ou sockets sem saber exatamente o que está fazendo, segundo o material?",
  options:["Porque é apenas uma questão estética","Porque alterações incorretas podem comprometer o funcionamento de hardware/serviços do sistema, podendo até causar instabilidade ou pane no sistema","Porque essas permissões são sempre somente leitura por padrão do kernel","Porque o chmod não tem efeito nesses tipos de arquivo"], correct:1,
  explanation:"Dispositivos de bloco, caractere e sockets representam interfaces críticas com hardware ou serviços do sistema; alterar suas permissões incorretamente pode interromper o funcionamento normal do sistema." },

// ===================== 104.6 — Criar e alterar links simbólicos e hardlinks (peso 2) =====================
{ id:"104.6-01", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Qual é a diferença fundamental entre um link simbólico e um link físico (hard link)?",
  options:["Não há diferença real, são sinônimos","Um link simbólico aponta para o CAMINHO de outro arquivo; um link físico é uma entrada adicional apontando para o mesmo INODE (dados) no disco","Links simbólicos só funcionam em diretórios; links físicos só em arquivos","Links físicos sempre ocupam o dobro do espaço em disco"], correct:1,
  explanation:"Um link simbólico (soft link) é um arquivo que armazena o caminho para outro arquivo; um link físico (hard link) é uma entrada adicional no sistema de arquivos apontando para o mesmo inode (os mesmos dados) do arquivo original." },

{ id:"104.6-02", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"O que é um inode, conforme descrito no material?",
  options:["Um tipo de partição especial","Uma estrutura de dados que armazena os atributos de um arquivo (permissões, proprietário, blocos de dados), funcionando como um 'índice'","Um comando para criar links","Um sinônimo para diretório raiz"], correct:1,
  explanation:"Um inode (index node) é a estrutura de dados que armazena metadados de um arquivo, como permissões, proprietário e a localização dos blocos de dados reais no disco." },

{ id:"104.6-03", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Qual comando cria um link físico apontando para um arquivo chamado target.txt?",
  options:["ln -s target.txt link_name","ln target.txt link_name","link target.txt link_name","mklink target.txt link_name"], correct:1,
  explanation:"ln TARGET LINK_NAME (sem a opção -s) cria um link físico (hard link); a opção -s é necessária para criar um link simbólico." },

{ id:"104.6-04", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Qual opção do comando ln é necessária para criar um LINK SIMBÓLICO, em vez de um link físico?",
  options:["-l","-s","-sym","-soft"], correct:1,
  explanation:"ln -s TARGET LINK_NAME cria um link simbólico (soft link), que armazena apenas o caminho para o destino, em vez de apontar para o mesmo inode." },

{ id:"104.6-05", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"O que acontece com um link FÍSICO se o arquivo original (com o nome com o qual foi criado primeiro) for excluído?",
  options:["O link físico para de funcionar imediatamente","O link físico continua funcionando normalmente, pois aponta para o mesmo inode/dados, que só são liberados quando TODOS os links que apontam para ele forem removidos","O sistema corrompe o sistema de arquivos","O conteúdo dos dados é perdido permanentemente"], correct:1,
  explanation:"Como ambos os nomes (original e link físico) apontam para o mesmo inode, excluir um deles apenas remove aquela entrada específica; o outro nome continua acessando os mesmos dados normalmente." },

{ id:"104.6-06", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"O que acontece com um link SIMBÓLICO se o arquivo de destino (para o qual ele aponta) for excluído?",
  options:["O link simbólico também é excluído automaticamente","O link simbólico continua existindo como arquivo, mas passa a apontar para 'nada' (fica quebrado/órfão), pois seu destino não existe mais","O link simbólico se transforma automaticamente em um arquivo regular com os dados antigos","É impossível excluir um arquivo enquanto houver links simbólicos apontando para ele"], correct:1,
  explanation:"Como o link simbólico apenas armazena o CAMINHO para o destino (não os dados), se o destino for excluído, o link continua existindo, mas se torna 'quebrado' (broken/dangling), apontando para um caminho inexistente." },

{ id:"104.6-07", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Qual coluna na saída de 'ls -li' permite verificar se dois nomes de arquivo são, na verdade, links físicos um do outro?",
  options:["A coluna de permissões","O número de inode (primeira coluna exibida com -i)","A coluna de tamanho","A data de modificação"], correct:1,
  explanation:"ls -li exibe o número de inode antes das permissões; se dois nomes de arquivo compartilham o MESMO número de inode, eles são links físicos apontando para os mesmos dados." },

{ id:"104.6-08", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Na saída de 'ls -l', qual coluna indica o número de links físicos (contagem de links) apontando para um arquivo?",
  options:["A primeira coluna (tipo e permissões)","A segunda coluna, logo após as permissões","A coluna de tamanho","A última coluna (nome do arquivo)"], correct:1,
  explanation:"A segunda coluna da saída de ls -l mostra a contagem de links físicos; por padrão, um arquivo novo tem contagem 1 (diretórios começam com 2), e cada hard link adicional aumenta essa contagem em 1." },

{ id:"104.6-09", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Quais são duas restrições importantes dos links FÍSICOS que NÃO se aplicam aos links simbólicos?",
  options:["Links físicos só podem ser criados por root; links simbólicos por qualquer usuário","Links físicos só podem apontar para ARQUIVOS (não diretórios) e devem estar no MESMO sistema de arquivos que o destino","Links físicos sempre ocupam espaço extra em disco; simbólicos nunca ocupam","Links físicos não podem ser removidos com rm"], correct:1,
  explanation:"Diferente dos links simbólicos (que podem apontar para arquivos OU diretórios, em qualquer sistema de arquivos), os links físicos só podem ser criados para arquivos, e o link e o destino devem residir no MESMO sistema de arquivos (pois compartilham o mesmo inode)." },

{ id:"104.6-10", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Na saída de 'ls -l' para um link simbólico, como o tipo de arquivo e o destino são exibidos?",
  options:["O tipo é '-' e o destino não é exibido","O tipo é 'l' e o nome é seguido por '-> destino', indicando para onde o link apontam","O tipo é 's' e nenhuma seta é exibida","O tipo é 'd' como um diretório comum"], correct:1,
  explanation:"Links simbólicos exibem o caractere 'l' como tipo de arquivo, e o nome do link é seguido pela seta '->' apontando para o caminho de destino (ex: softlink -> target.txt)." },

{ id:"104.6-11", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Na saída de 'ls -l' para um link simbólico, as permissões exibidas (geralmente rwxrwxrwx) refletem as permissões reais de acesso?",
  options:["Sim, sempre refletem exatamente o acesso permitido","Não — as permissões exibidas para o link em si são apenas simbólicas; na prática, o acesso é determinado pelas permissões do ARQUIVO DE DESTINO","Apenas em sistemas ext4","Apenas quando criado por root"], correct:1,
  explanation:"As permissões mostradas para um link simbólico (geralmente todas habilitadas, rwxrwxrwx) não refletem o controle de acesso real; na prática, o sistema verifica as permissões do arquivo de DESTINO ao acessar através do link." },

{ id:"104.6-12", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Ao criar um link simbólico com um caminho RELATIVO para o destino (em vez de absoluto), o que pode ocorrer se o link for posteriormente MOVIDO para outro diretório?",
  options:["Nada muda, links relativos sempre funcionam","O link pode 'quebrar', pois o caminho relativo é interpretado em relação à NOVA localização do link, que pode não conter mais o destino esperado","O destino é movido automaticamente junto com o link","O sistema converte automaticamente para caminho absoluto"], correct:1,
  explanation:"Um caminho relativo em um link simbólico é resolvido em relação à localização atual do PRÓPRIO link; se o link for movido para outro diretório, esse caminho relativo pode não apontar mais para o destino correto, quebrando o link." },

{ id:"104.6-13", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Para evitar que um link simbólico 'quebre' ao ser movido para outro diretório, qual prática é recomendada ao criá-lo?",
  options:["Sempre usar nomes de arquivo muito curtos","Especificar o caminho ABSOLUTO completo para o destino, em vez de um caminho relativo","Criar o link como root","Usar apenas links físicos em vez de simbólicos"], correct:1,
  explanation:"Usar o caminho absoluto completo para o destino (ex: /home/carol/Documents/original.txt) garante que o link continuará funcionando independentemente de onde o próprio arquivo de link seja movido." },

{ id:"104.6-14", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Quais comandos podem ser usados para mover ou remover tanto links físicos quanto links simbólicos, já que ambos são tratados como entradas regulares no sistema de arquivos?",
  options:["Apenas comandos especiais como linkrm e linkmv","mv (para mover/renomear) e rm (para remover), os mesmos comandos usados para arquivos comuns","Apenas unlink, nunca rm ou mv","cp e dd exclusivamente"], correct:1,
  explanation:"Tanto links físicos quanto simbólicos podem ser movidos/renomeados com mv e removidos com rm, da mesma forma que qualquer outro arquivo regular." },

{ id:"104.6-15", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Se você executar 'ln target.txt' (sem especificar um nome de link), o que acontece?",
  options:["O comando falha com erro de sintaxe","É criado um link físico no diretório atual com o MESMO nome do arquivo de destino","O destino é renomeado para 'link'","Nenhum arquivo é criado"], correct:1,
  explanation:"Quando o segundo parâmetro (nome do link) é omitido, ln cria o link no diretório atual usando o mesmo nome base do arquivo de destino." },

{ id:"104.6-16", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Diferente de uma CÓPIA de arquivo (feita com cp), o que caracteriza um link físico em termos de uso de espaço em disco e sincronização de conteúdo?",
  options:["Um link físico duplica o espaço em disco, assim como uma cópia","Um link físico NÃO ocupa espaço adicional para os dados (apenas uma entrada no sistema de arquivos) e qualquer alteração via um nome reflete automaticamente em todos os outros nomes, pois compartilham o mesmo inode","Um link físico é sempre maior que o arquivo original","Um link físico exige sincronização manual periódica"], correct:1,
  explanation:"Uma cópia (cp) duplica os dados, ocupando espaço extra e tornando-se independente; um link físico apenas adiciona uma nova entrada apontando para o MESMO inode, sem duplicar dados, e alterações em um nome refletem em todos os outros imediatamente." },

{ id:"104.6-17", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"É possível criar um link físico que aponte para um arquivo em outra PARTIÇÃO ou outro disco?",
  options:["Sim, sempre, sem restrições","Não — links físicos exigem que o link e o destino estejam no MESMO sistema de arquivos, já que compartilham o mesmo número de inode (que é local a cada sistema de arquivos)","Sim, mas apenas se ambos forem ext4","Apenas se o usuário for root"], correct:1,
  explanation:"Como links físicos dependem do número de inode (que é único apenas dentro de um mesmo sistema de arquivos), eles não podem ser criados entre diferentes partições ou dispositivos — isso é uma limitação exclusiva dos links físicos, não dos simbólicos." },

{ id:"104.6-18", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Um diretório recém-criado, sem nenhum arquivo dentro dele, geralmente exibe uma contagem de links igual a 2 na saída de 'ls -l'. Por que esse valor é 2, e não 1 como em um arquivo novo?",
  options:["É um erro do sistema de arquivos","O próprio diretório (.) e a entrada dele dentro do diretório pai contam como duas referências distintas ao mesmo inode","Diretórios sempre têm dois proprietários","O valor 2 indica que há exatamente dois arquivos dentro dele"], correct:1,
  explanation:"Um diretório novo tem contagem de links 2 porque ele é referenciado tanto pela sua própria entrada '.' (dentro de si mesmo) quanto pela entrada com seu nome dentro do diretório pai — ambos apontando para o mesmo inode." },

{ id:"104.6-19", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Em um diretório com um arquivo original.txt e um link físico chamado backup.txt apontando para ele, se você EDITAR o conteúdo de backup.txt e salvar, o que acontece com original.txt?",
  options:["original.txt permanece inalterado, pois são arquivos independentes","O conteúdo de original.txt também é alterado, pois ambos os nomes apontam para o mesmo inode/dados no disco","O sistema cria automaticamente uma terceira cópia","É necessário sincronizar manualmente os dois arquivos"], correct:1,
  explanation:"Como ambos os nomes (original.txt e backup.txt) são links físicos para o MESMO inode, qualquer alteração de conteúdo feita através de um dos nomes é refletida instantaneamente no outro, pois são, na prática, o mesmo arquivo." },

{ id:"104.6-20", subtopic:"104.6", subtopicName:"Criar e alterar links simbólicos e hardlinks",
  question:"Qual é uma vantagem prática de usar um link SIMBÓLICO em vez de um link físico para administração de sistemas, considerando suas capacidades mais amplas?",
  options:["Links simbólicos são sempre mais rápidos de acessar","Links simbólicos podem apontar para diretórios e atravessar diferentes sistemas de arquivos/partições, sendo úteis, por exemplo, para apontar para versões de software ou configurações em outro disco","Links simbólicos nunca podem ser quebrados","Links simbólicos sempre exigem privilégios de root"], correct:1,
  explanation:"A capacidade de apontar para diretórios e atravessar fronteiras entre sistemas de arquivos torna os links simbólicos mais flexíveis para tarefas administrativas, como apontar para versões alternativas de configuração ou software em outra partição." },

// ===================== 104.7 — Encontrar arquivos de sistema e conhecer sua localização correta (peso 2) =====================
{ id:"104.7-01", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"O que é o FHS (Filesystem Hierarchy Standard)?",
  options:["Um sistema de arquivos específico, como o ext4","Um padrão que define a estrutura de diretórios e o conteúdo esperado de cada um nos sistemas Linux, mantido pela Linux Foundation","Um comando para verificar erros no disco","Um protocolo de rede para compartilhamento de arquivos"], correct:1,
  explanation:"O FHS é um padrão (não obrigatório, mas amplamente seguido) que define o layout padrão de diretórios em sistemas Linux, facilitando a interoperabilidade e administração entre distribuições." },

{ id:"104.7-02", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Segundo o FHS, qual diretório armazena os binários ESSENCIAIS, disponíveis para todos os usuários do sistema?",
  options:["/sbin","/opt","/bin","/lib"], correct:2,
  explanation:"/bin armazena binários essenciais necessários para a operação básica do sistema, acessíveis a todos os usuários." },

{ id:"104.7-03", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual diretório do FHS contém os arquivos necessários ao PROCESSO DE INICIALIZAÇÃO, incluindo o kernel e o initrd?",
  options:["/boot","/sys","/run","/dev"], correct:0,
  explanation:"/boot armazena os arquivos essenciais para a inicialização, incluindo o kernel do Linux e o disco RAM inicial (initrd/initramfs)." },

{ id:"104.7-04", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Segundo o FHS, qual diretório contém arquivos de configuração ESPECÍFICOS DO HOSPEDEIRO (host)?",
  options:["/etc","/var","/usr","/opt"], correct:0,
  explanation:"/etc armazena os arquivos de configuração específicos da máquina (host); programas podem criar subdiretórios dentro dele para suas próprias configurações." },

{ id:"104.7-05", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual diretório do FHS é destinado a PACOTES DE SOFTWARE OPCIONAIS, frequentemente usado por softwares de terceiros instalados manualmente?",
  options:["/srv","/opt","/usr/local","/var/opt"], correct:1,
  explanation:"/opt é o diretório destinado a pacotes de software opcionais, comumente usados por aplicações de terceiros que não seguem a estrutura padrão de instalação da distribuição." },

{ id:"104.7-06", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual diretório do FHS armazena dados de SERVIÇOS fornecidos pelo sistema, como o conteúdo de um servidor web (ex: /srv/www)?",
  options:["/srv","/var","/run","/proc"], correct:0,
  explanation:"/srv armazena dados específicos de serviços hospedados pelo sistema, como arquivos servidos por um servidor web ou FTP." },

{ id:"104.7-07", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Segundo o FHS, qual é a recomendação em relação ao diretório /tmp e a preservação de arquivos entre execuções de um programa?",
  options:["Os arquivos em /tmp são sempre preservados permanentemente","Não se deve presumir que arquivos em /tmp serão preservados; recomenda-se que o diretório seja limpo na inicialização do sistema","Arquivos em /tmp nunca podem ser apagados pelo sistema","/tmp é exclusivo para arquivos de configuração"], correct:1,
  explanation:"O FHS recomenda que /tmp seja limpo durante a inicialização do sistema e que programas não presumam que arquivos lá armazenados persistirão entre execuções." },

{ id:"104.7-08", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual é a diferença entre /tmp e /var/tmp em relação à persistência de arquivos temporários?",
  options:["Não há diferença, são sinônimos","/tmp pode ser limpo na inicialização do sistema; /var/tmp NÃO deve ser limpo no boot, preservando arquivos entre reinicializações","/var/tmp é mais rápido por estar em RAM","/tmp é exclusivo para o usuário root"], correct:1,
  explanation:"Enquanto /tmp pode (e geralmente é) limpo a cada boot, /var/tmp é destinado a arquivos temporários que devem persistir entre reinicializações do sistema." },

{ id:"104.7-09", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual diretório armazena arquivos variáveis de TEMPO DE EXECUÇÃO de processos ativos (como arquivos .pid), e que deve ser limpo na inicialização?",
  options:["/run","/proc","/sys","/dev"], correct:0,
  explanation:"/run contém dados variáveis de tempo de execução usados por processos ativos (como arquivos .pid); deve ser limpo na inicialização. Em sistemas mais antigos, essa função pertencia a /var/run, hoje frequentemente um link simbólico para /run." },

{ id:"104.7-10", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual opção do find restringe a busca a, no máximo, N níveis de profundidade de subdiretórios a partir do ponto de partida?",
  options:["-mindepth N","-maxdepth N","-level N","-depth N (exato)"], correct:1,
  explanation:"find ... -maxdepth N limita a busca a, no máximo, N níveis de profundidade (contando o diretório de partida como nível 1)." },

{ id:"104.7-11", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual opção do find evita que a busca 'mergulhe' em sistemas de arquivos diferentes montados dentro da hierarquia pesquisada?",
  options:["-xdev ou -mount","-local","-fstype only","-nojump"], correct:0,
  explanation:"As opções -mount (ou -xdev) impedem que find atravesse para outros sistemas de arquivos montados dentro da árvore de diretórios pesquisada, restringindo a busca ao sistema de arquivos do ponto de partida." },

{ id:"104.7-12", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual opção do find busca por arquivos com EXATAMENTE a permissão especificada, e qual variação busca por arquivos com PELO MENOS aquela permissão (usando o prefixo -)?",
  options:["-perm NNNN (exato) e -perm -NNNN (pelo menos)","-perm +NNNN (exato) e -perm NNNN (pelo menos)","-mode e -minmode","-access e -minaccess"], correct:0,
  explanation:"find -perm NNNN busca correspondência EXATA de permissões; find -perm -NNNN busca arquivos que tenham AO MENOS aquelas permissões definidas (podendo ter outras adicionais)." },

{ id:"104.7-13", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual conjunto de opções do find busca, respectivamente, por arquivos ACESSADOS, com ATRIBUTOS ALTERADOS, e MODIFICADOS há N*24 horas?",
  options:["-amin, -cmin, -mmin (em minutos)","-atime, -ctime, -mtime (em períodos de 24 horas)","-access, -change, -modify","-aday, -cday, -mday"], correct:1,
  explanation:"-atime N, -ctime N e -mtime N correspondem a arquivos acessados, com atributos alterados ou modificados, respectivamente, há N períodos de 24 horas; as versões em minutos são -amin, -cmin e -mmin." },

{ id:"104.7-14", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Por que a opção '-cmin N' (ou -ctime N) do find é considerada especialmente abrangente para detectar alterações?",
  options:["Porque busca apenas por arquivos criados, nunca modificados","Porque qualquer alteração de atributo é considerada, incluindo mudanças de permissão, não apenas alterações de conteúdo","Porque ignora completamente o conteúdo do arquivo","Porque só funciona em sistemas ext4"], correct:1,
  explanation:"-cmin/-ctime correspondem a QUALQUER alteração de atributo do inode (incluindo mudanças de permissões, proprietário, ou mesmo leitura/gravação), tornando-os mais abrangentes que -mtime (que cobre apenas modificações de conteúdo)." },

{ id:"104.7-15", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual é a principal diferença entre find e locate na forma como realizam buscas?",
  options:["São idênticos em funcionamento","find pesquisa em tempo real no sistema de arquivos; locate consulta um banco de dados pré-construído (por updatedb), sendo mais rápido mas potencialmente desatualizado","locate sempre é mais lento que find","find só funciona com root; locate funciona com qualquer usuário"], correct:1,
  explanation:"find percorre o sistema de arquivos em tempo real (sempre atualizado, porém mais lento); locate consulta um banco de dados pré-indexado, sendo muito mais rápido, mas podendo estar desatualizado se o updatedb não tiver sido executado recentemente." },

{ id:"104.7-16", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual comando deve ser executado para ATUALIZAR o banco de dados usado pelo locate, refletindo arquivos criados/excluídos recentemente?",
  options:["locate --update","refreshdb","updatedb","find --reindex"], correct:2,
  explanation:"updatedb reconstrói o banco de dados consultado pelo locate, garantindo que arquivos recém-criados ou excluídos sejam refletidos corretamente nas próximas buscas." },

{ id:"104.7-17", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual opção do locate verifica se o arquivo encontrado no banco de dados AINDA EXISTE no disco antes de exibi-lo, evitando resultados obsoletos?",
  options:["-c","-e","-A","-i"], correct:1,
  explanation:"locate -e (--existing) verifica a existência real do arquivo antes de incluí-lo na saída, evitando mostrar arquivos que já foram excluídos desde a última atualização do banco de dados." },

{ id:"104.7-18", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual opção do locate exige que TODOS os múltiplos padrões fornecidos correspondam ao mesmo caminho de arquivo (em vez de qualquer um deles, comportamento padrão)?",
  options:["-A (--all)","-c (--count)","-i (--ignore-case)","-r (--regexp)"], correct:0,
  explanation:"locate -A PADRAO1 PADRAO2 exige que o arquivo corresponda a TODOS os padrões fornecidos simultaneamente, diferente do comportamento padrão que mostra arquivos correspondentes a QUALQUER um dos padrões." },

{ id:"104.7-19", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual arquivo de configuração controla o comportamento do updatedb, incluindo quais tipos de sistemas de arquivos e caminhos devem ser ignorados (variáveis PRUNEFS e PRUNEPATHS)?",
  options:["/etc/locate.conf","/etc/updatedb.conf","/etc/find.conf","/etc/mlocate.cfg"], correct:1,
  explanation:"/etc/updatedb.conf controla o comportamento do updatedb através de variáveis como PRUNEFS (tipos de FS a ignorar), PRUNENAMES, PRUNEPATHS e PRUNE_BIND_MOUNTS." },

{ id:"104.7-20", subtopic:"104.7", subtopicName:"Encontrar arquivos de sistema e conhecer sua localização correta",
  question:"Qual é a diferença entre os comandos which, type e whereis ao localizar um comando no sistema?",
  options:["São idênticos em todas as funcionalidades","which mostra apenas o caminho do executável; type identifica também se é builtin/alias/função; whereis pode mostrar também páginas de manual e código-fonte","whereis é exclusivo para diretórios; which e type são exclusivos para arquivos","type só funciona com sudo"], correct:1,
  explanation:"which mostra apenas o caminho absoluto de um executável; type identifica adicionalmente se o comando é shell builtin, alias, função ou arquivo; whereis vai além, podendo mostrar também a localização de páginas de manual (-m) e código-fonte (-s), além do binário (-b)." },

];
