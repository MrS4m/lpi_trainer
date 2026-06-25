// LPIC-1 Exame 101 — Tópico 102: Instalação do Linux e administração de Pacotes
// Peso oficial: 102.1=2, 102.2=2, 102.3=1, 102.4=3, 102.5=3, 102.6=1 (total tópico = 12)
const EXAM101_TOPICO102 = [

// ===================== 102.1 — Dimensionar partições de disco (peso 2) =====================
{ id:"102.1-01", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"O que é uma partição, no contexto de discos Linux?",
  options:["Um arquivo de configuração do sistema","Um subconjunto lógico de um disco físico, delimitando uma área para armazenamento de dados","Um tipo de sistema de arquivos","Um diretório especial montado em /mnt"], correct:1,
  explanation:"Uma partição é um subconjunto lógico ('cerca lógica') do disco físico, permitindo compartimentar os dados armazenados nele." },

{ id:"102.1-02", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Qual a principal diferença entre uma partição tradicional e um volume lógico criado com LVM?",
  options:["Volumes lógicos não podem ser formatados","Partições não podem abranger vários discos, enquanto volumes lógicos podem combinar espaço de vários discos","LVM é exclusivo para sistemas de arquivos FAT32","Partições sempre têm tamanho fixo de 1GB"], correct:1,
  explanation:"Partições tradicionais não podem abranger vários discos físicos; o LVM permite combinar partições de discos diferentes em um único volume lógico flexível." },

{ id:"102.1-03", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"No LVM, qual é a unidade básica que representa um dispositivo de bloco do sistema, como uma partição de disco ou uma matriz RAID?",
  options:["Volume Lógico (LV)","Grupo de Volumes (VG)","Volume Físico (PV)","Extensão Lógica (LE)"], correct:2,
  explanation:"O Volume Físico (PV) é a unidade básica do LVM, representando um dispositivo de bloco real, como uma partição ou array RAID." },

{ id:"102.1-04", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"No LVM, vários Volumes Físicos (PVs) são agrupados para formar o que, visto pelo sistema como um único dispositivo lógico com capacidade combinada?",
  options:["Um Volume Lógico (LV)","Um Grupo de Volumes (VG)","Uma Extensão Física (PE)","Um RAID lógico"], correct:1,
  explanation:"Os PVs são agrupados em Grupos de Volumes (VG), que abstraem os dispositivos físicos subjacentes como um único dispositivo lógico." },

{ id:"102.1-05", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Como é calculado o tamanho de um Volume Lógico (LV) no LVM?",
  options:["Pelo tamanho do disco físico inteiro","Pelo tamanho das Extensões Físicas (PE) multiplicado pelo número de extensões alocadas ao volume","Por um valor fixo de 4GB definido pelo padrão LVM","Pela soma de todas as partições do Grupo de Volumes"], correct:1,
  explanation:"O tamanho de um LV é definido pelo tamanho das extensões físicas (por padrão 4MB) multiplicado pelo número de extensões atribuídas ao volume." },

{ id:"102.1-06", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Qual é o caminho típico de um dispositivo de bloco criado para um Volume Lógico chamado 'dados' dentro do Grupo de Volumes 'vg01'?",
  options:["/dev/vg01/dados","/dev/lvm/vg01-dados","/lvm/vg01/dados","/dev/dados/vg01"], correct:0,
  explanation:"O dispositivo de bloco do LV é criado em /dev/VGNAME/LVNAME, ou seja, /dev/vg01/dados neste exemplo." },

{ id:"102.1-07", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Por que é recomendável manter o diretório /var em uma partição separada da partição raiz (/)?",
  options:["Para acelerar o boot do sistema","Porque /var não pode conter arquivos maiores que 100MB","Para evitar que um processo descontrolado escrevendo em /var/log esgote o espaço da partição raiz e cause pânico do kernel","Porque o kernel exige que /var esteja sempre em outro disco"], correct:2,
  explanation:"Se /var estiver na partição raiz, um processo defeituoso escrevendo excessivamente em /var/log ou /var/tmp pode esgotar o espaço livre e causar pânico do kernel; uma partição separada isola esse risco." },

{ id:"102.1-08", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Qual diretório armazena, por padrão, os diretórios pessoais (home) dos usuários comuns do sistema?",
  options:["/usr/home","/home","/root","/var/home"], correct:1,
  explanation:"/home é o diretório padrão para os diretórios pessoais dos usuários comuns; o diretório do root é uma exceção, localizado em /root." },

{ id:"102.1-09", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Historicamente, por que a partição /boot deveria estar localizada antes do cilindro 1024 do disco em sistemas legados com BIOS?",
  options:["Para acelerar a leitura de dados","Porque a BIOS PC original endereçava discos via CHS, com limite de 1024 cilindros (cerca de 528MB), tornando inacessível qualquer coisa além desse limite","Porque o GRUB exige isso por padrão","Porque o kernel do Linux só inicializa a partir do primeiro cilindro"], correct:1,
  explanation:"A BIOS original usava endereçamento CHS limitado a 1024 cilindros (~528MB); por isso, a partição de boot deve estar dentro desse limite para garantir compatibilidade." },

{ id:"102.1-10", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Em qual diretório a Partição de Sistema EFI (ESP) costuma ser montada em um sistema Linux?",
  options:["/boot","/boot/efi","/efi","/mnt/esp"], correct:1,
  explanation:"A ESP, formatada em um sistema de arquivos baseado em FAT, é montada em /boot/efi em sistemas Linux que utilizam UEFI." },

{ id:"102.1-11", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Em um disco particionado com o esquema MBR, qual é o ID de partição usado para identificar a Partição de Sistema EFI?",
  options:["0x82","0x83","0xEF","0x0C"], correct:2,
  explanation:"Em discos particionados com MBR, a ESP recebe o ID de partição 0xEF; em discos GPT, ela possui um GUID específico." },

{ id:"102.1-12", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"O que é necessário fazer antes que uma partição de troca (swap) possa ser usada pelo sistema?",
  options:["Formatá-la com ext4","Configurá-la com o utilitário mkswap","Montá-la em /swap","Criptografá-la com LUKS"], correct:1,
  explanation:"Uma partição de swap precisa ser preparada com o utilitário mkswap antes de poder ser ativada e usada pelo sistema." },

{ id:"102.1-13", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"É possível visualizar o conteúdo de uma partição de troca como se fosse um diretório comum?",
  options:["Sim, sempre","Não, a partição de troca não pode ser montada e acessada como um diretório normal","Sim, apenas com privilégios root","Apenas em sistemas com Btrfs"], correct:1,
  explanation:"A partição de troca não é montada como as demais e não é possível acessar ou visualizar seu conteúdo como um sistema de arquivos convencional." },

{ id:"102.1-14", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Segundo a recomendação clássica da Red Hat para RHEL 7, qual é o tamanho de swap recomendado para um sistema com 4GB de RAM (sem hibernação)?",
  options:["Igual à quantidade de RAM (4GB)","O dobro da RAM (8GB)","Mínimo de 4GB fixos","Não é necessário swap com essa quantidade de RAM"], correct:0,
  explanation:"Para sistemas com 2-8GB de RAM, a recomendação é um swap igual à quantidade de RAM instalada (sem considerar hibernação)." },

{ id:"102.1-15", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Além de partições de troca dedicadas, como é possível aumentar rapidamente o espaço de swap disponível em um sistema Linux já em produção?",
  options:["Reiniciando o sistema com mais RAM","Usando arquivos de troca (swap files) em vez de partições dedicadas","Comprimindo a partição raiz","Isso não é possível sem reparticionar o disco"], correct:1,
  explanation:"O Linux suporta arquivos de troca (swap files) além de partições dedicadas, permitindo aumentar rapidamente o espaço de swap sem repartilhar o disco." },

{ id:"102.1-16", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Em qual diretório os arquivos do gerenciador de inicialização GRUB são tipicamente armazenados em um sistema Linux?",
  options:["/etc/grub","/boot/grub","/usr/grub","/lib/grub"], correct:1,
  explanation:"Os arquivos do GRUB (configuração, módulos, fontes) costumam ficar armazenados em /boot/grub." },

{ id:"102.1-17", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Tecnicamente, é obrigatório ter uma partição /boot separada da partição raiz para que o GRUB funcione?",
  options:["Sim, sempre obrigatório","Não, o GRUB normalmente pode montar a partição raiz e carregar arquivos de um diretório /boot dentro dela","Apenas em sistemas UEFI","Apenas em sistemas com mais de um disco"], correct:1,
  explanation:"Uma partição /boot dedicada não é estritamente necessária; o GRUB geralmente consegue montar a partição raiz e acessar um diretório /boot dentro dela, embora separá-la traga vantagens de segurança." },

{ id:"102.1-18", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Qual diretório de 'dados variáveis' contém, entre outros, os logs do sistema (/var/log), arquivos temporários (/var/tmp) e dados de cache de aplicativos?",
  options:["/tmp","/var","/opt","/srv"], correct:1,
  explanation:"/var contém 'dados variáveis' como logs (/var/log), arquivos temporários (/var/tmp) e cache de aplicativos (/var/cache)." },

{ id:"102.1-19", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Em um Grupo de Volumes do LVM, como as extensões físicas (PE) se relacionam com as extensões lógicas (LE) de um volume lógico?",
  options:["Não há relação entre elas","Cada extensão lógica é normalmente mapeada para uma extensão física, podendo variar se houver espelhamento de disco","As LEs são sempre maiores que as PEs","PE e LE são sinônimos do mesmo conceito"], correct:1,
  explanation:"De maneira geral, cada extensão lógica (LE) é mapeada para uma extensão física (PE), salvo o uso de recursos como espelhamento de disco." },

{ id:"102.1-20", subtopic:"102.1", subtopicName:"Dimensionar partições de disco",
  question:"Por que pode ser vantajoso colocar a partição /var em um disco físico diferente da partição raiz, em um servidor de banco de dados?",
  options:["Para reduzir o tamanho do kernel","Para adicionar uma camada extra de proteção contra falhas físicas do disco que afetariam o sistema raiz","Porque bancos de dados exigem obrigatoriamente discos SSD","Para permitir o uso de RAID 0 apenas em /var"], correct:1,
  explanation:"Separar /var em um disco diferente protege o sistema raiz contra falhas físicas naquele disco, especialmente importante em servidores com alta carga de escrita, como bancos de dados." },

// ===================== 102.2 — Instalar o gerenciador de inicialização (peso 2) =====================
{ id:"102.2-01", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual é o único objetivo do código de um gerenciador de inicialização (bootloader)?",
  options:["Gerenciar contas de usuário","Carregar o kernel do sistema operacional e entregar o controle a ele","Formatar partições durante o boot","Executar verificação de integridade de hardware"], correct:1,
  explanation:"O único objetivo do bootloader é carregar o kernel de um sistema operacional e passar o controle a ele; o kernel então assume a configuração do hardware e demais tarefas." },

{ id:"102.2-02", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual gerenciador de inicialização substituiu, na maioria das distribuições modernas, sua versão original (hoje chamada GRUB Legacy)?",
  options:["LILO","GRUB 2","systemd-boot","SYSLINUX"], correct:1,
  explanation:"O GRUB 2 é a remodelagem completa do GRUB original (hoje GRUB Legacy), oferecendo configuração mais flexível, suporte a temas e UUIDs, entre outras melhorias." },

{ id:"102.2-03", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No GRUB 2, como são numerados os discos e as partições?",
  options:["Discos a partir de zero, partições a partir de um","Discos e partições ambos a partir de zero","Discos e partições ambos a partir de um","Discos a partir de um, partições a partir de zero"], correct:0,
  explanation:"No GRUB 2, discos são numerados a partir de zero (hd0, hd1...) e partições a partir de um (,1 ,2...), diferente do GRUB Legacy que numera ambos a partir de zero." },

{ id:"102.2-04", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No GRUB Legacy, como são numerados os discos e as partições?",
  options:["Discos a partir de zero, partições a partir de um","Ambos a partir de zero","Ambos a partir de um","Discos a partir de um, partições a partir de zero"], correct:1,
  explanation:"Diferente do GRUB 2, no GRUB Legacy tanto discos quanto partições são numerados a partir de zero; assim, root (hd0,0) refere-se à primeira partição do primeiro disco." },

{ id:"102.2-05", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual comando instala o GRUB 2 no disco /dev/sda, usando os arquivos localizados em /mnt/tmp como diretório de boot?",
  options:["grub-install --boot-directory=/mnt/tmp /dev/sda","grub-mkconfig -o /mnt/tmp /dev/sda","update-grub --target=/dev/sda --dir=/mnt/tmp","grub-setup /dev/sda /mnt/tmp"], correct:0,
  explanation:"grub-install --boot-directory=/mnt/tmp /dev/sda instala o GRUB 2 no dispositivo /dev/sda usando os arquivos de boot localizados em /mnt/tmp." },

{ id:"102.2-06", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual é o arquivo principal e gerado automaticamente do GRUB 2, que NÃO deve ser editado manualmente?",
  options:["/etc/default/grub","/boot/grub/grub.cfg","/boot/grub/menu.lst","/etc/grub.conf"], correct:1,
  explanation:"/boot/grub/grub.cfg é gerado automaticamente por grub-mkconfig/update-grub; edições manuais nele são sobrescritas. As alterações devem ser feitas em /etc/default/grub." },

{ id:"102.2-07", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Após editar /etc/default/grub, qual comando deve ser executado para gerar a configuração final do GRUB 2?",
  options:["grub-install","update-grub (atalho para grub-mkconfig -o /boot/grub/grub.cfg)","grub-reconfig","grub2-apply"], correct:1,
  explanation:"update-grub é normalmente um atalho para 'grub-mkconfig -o /boot/grub/grub.cfg', regenerando o arquivo de configuração a partir de /etc/default/grub e /etc/grub.d/." },

{ id:"102.2-08", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Em /etc/default/grub, qual variável define o tempo, em segundos, que o GRUB 2 aguarda antes de inicializar a entrada padrão automaticamente?",
  options:["GRUB_DEFAULT","GRUB_TIMEOUT","GRUB_CMDLINE_LINUX","GRUB_WAIT"], correct:1,
  explanation:"GRUB_TIMEOUT define o tempo de espera em segundos; valor 0 inicializa direto sem menu, e -1 espera indefinidamente por seleção do usuário." },

{ id:"102.2-09", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Em qual diretório devem ser adicionadas entradas de menu personalizadas para o GRUB 2 (geralmente no arquivo 40_custom)?",
  options:["/boot/grub/custom/","/etc/grub.d/","/etc/default/grub.d/","/boot/grub/entries/"], correct:1,
  explanation:"Scripts executáveis dentro de /etc/grub.d/ são processados em ordem numérica pelo update-grub; entradas personalizadas costumam ir no arquivo 40_custom." },

{ id:"102.2-10", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual comando do shell do GRUB 2 deve ser usado para inicializar o sistema usando a entrada configurada (após linux e initrd serem definidos)?",
  options:["start","boot","run","go"], correct:1,
  explanation:"Após configurar root, carregar o kernel com linux e o initrd, o comando boot inicializa efetivamente o sistema a partir do shell do GRUB 2." },

{ id:"102.2-11", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No shell de resgate do GRUB 2 (prompt 'grub rescue>'), quais módulos geralmente precisam ser carregados com insmod antes de inicializar o sistema?",
  options:["normal e linux","ext4 e fat","usb e pci","kernel e initrd"], correct:0,
  explanation:"No shell de resgate, é necessário carregar os módulos normal e linux com insmod antes de poder definir root, carregar o kernel e inicializar." },

{ id:"102.2-12", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual comando, no shell do GRUB 2, busca automaticamente por uma partição com um UUID de sistema de arquivos específico e a define como root?",
  options:["search --set=root --fs-uuid UUID","find-uuid UUID","mount --uuid UUID","root --auto-uuid UUID"], correct:0,
  explanation:"search --set=root --fs-uuid <UUID> instrui o GRUB a procurar pela partição com aquele UUID e definir como dispositivo raiz, sem precisar especificar o disco/partição diretamente." },

{ id:"102.2-13", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No arquivo /boot/grub/menu.lst do GRUB Legacy, qual comando define o título exibido para uma entrada no menu de boot?",
  options:["title","label","name","menuentry"], correct:0,
  explanation:"No GRUB Legacy, o comando title define o rótulo exibido no menu; no GRUB 2, isso é feito com menuentry \"Título\" { ... }." },

{ id:"102.2-14", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No GRUB Legacy, qual comando instala o gerenciador de inicialização no MBR do disco, a partir do shell do GRUB, após definir root com root (hd0,0)?",
  options:["install","setup (hd0)","grub-install (hd0)","write (hd0)"], correct:1,
  explanation:"O comando setup (hd0), executado no shell do GRUB Legacy após configurar root, instala o GRUB no MBR do disco indicado." },

{ id:"102.2-15", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"O que o comando 'chainload +1' faz em uma entrada do GRUB Legacy usada para carregar o Windows?",
  options:["Carrega diretamente o kernel do Linux na partição 1","Diz ao GRUB para carregar o primeiro setor da partição de inicialização, onde geralmente está o bootloader de outro SO","Formata a partição 1 em NTFS","Cria um initrd temporário para o Windows"], correct:1,
  explanation:"chainload +1 instrui o GRUB a carregar o primeiro setor da partição definida em root, tipicamente onde reside o gerenciador de inicialização de outro sistema operacional (carregamento em cadeia)." },

{ id:"102.2-16", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual comando do GRUB Legacy define um sinalizador indicando que a partição é ativa, necessário ao carregar sistemas como o Windows via chainloading?",
  options:["activate","makeactive","setactive","boot --active"], correct:1,
  explanation:"makeactive marca a partição atual (root) como ativa, funcionando apenas em partições primárias do esquema DOS, necessário para o chainload de sistemas como o Windows." },

{ id:"102.2-17", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual é o nome típico do arquivo que contém o kernel do Linux dentro de /boot, com sufixo '-z' indicando compactação?",
  options:["vmlinux-VERSION","vmlinuz-VERSION","kernel-VERSION","System.map-VERSION"], correct:1,
  explanation:"O kernel costuma se chamar vmlinux-VERSION ou, quando compactado (indicado pelo 'z' final), vmlinuz-VERSION." },

{ id:"102.2-18", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Qual arquivo dentro de /boot é uma tabela de consulta entre nomes de símbolos (variáveis/funções) e suas posições na memória, útil para depurar um kernel panic?",
  options:["initrd.img-VERSION","config-VERSION","System.map-VERSION","vmlinuz-VERSION"], correct:2,
  explanation:"System.map-VERSION mapeia símbolos do kernel (variáveis e funções) às suas posições de memória, ajudando a depurar falhas como o kernel panic." },

{ id:"102.2-19", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"Se GRUB_ENABLE_CRYPTODISK=y estiver definido em /etc/default/grub, o que acontece?",
  options:["O GRUB ignora discos criptografados","Comandos como grub-mkconfig e grub-install procuram discos criptografados e adicionam suporte para acessá-los na inicialização, exigindo senha","O sistema passa a usar apenas SSH para boot remoto","Todos os módulos do GRUB são removidos"], correct:1,
  explanation:"Com GRUB_ENABLE_CRYPTODISK=y, ferramentas do GRUB detectam discos criptografados e adicionam o suporte necessário para desbloqueá-los (com senha) durante o boot." },

{ id:"102.2-20", subtopic:"102.2", subtopicName:"Instalar o gerenciador de inicialização",
  question:"No shell interativo do GRUB 2, qual tecla deve ser pressionada na tela de menu para abrir o prompt de comando (grub>)?",
  options:["E","C","Tab","F2"], correct:1,
  explanation:"A tecla C abre o shell de comando do GRUB 2 (prompt grub>); a tecla E é usada para editar uma entrada de menu selecionada." },

// ===================== 102.3 — Controle de bibliotecas compartilhadas (peso 1) =====================
{ id:"102.3-01", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual é a principal diferença entre uma biblioteca estática e uma biblioteca compartilhada (dinâmica)?",
  options:["Bibliotecas estáticas só funcionam em 32 bits","A biblioteca estática é copiada para dentro do executável no momento do vínculo; a compartilhada precisa estar disponível em tempo de execução","Bibliotecas compartilhadas não podem ser atualizadas","Não há diferença prática entre elas"], correct:1,
  explanation:"Bibliotecas estáticas são incorporadas ao executável durante a vinculação (sem dependências em tempo de execução); bibliotecas compartilhadas permanecem externas e precisam estar disponíveis quando o programa é executado." },

{ id:"102.3-02", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual é a vantagem econômica de usar bibliotecas compartilhadas em vez de estáticas?",
  options:["Os programas ficam maiores, mas mais rápidos","Apenas uma cópia da biblioteca é carregada na memória, mesmo quando usada por vários programas, reduzindo uso de recursos","Bibliotecas compartilhadas não precisam de licença","Eliminam totalmente a necessidade de testes de compatibilidade"], correct:1,
  explanation:"Com bibliotecas compartilhadas, apenas uma cópia do código fica carregada na memória mesmo que vários programas a utilizem simultaneamente, economizando RAM e espaço em disco." },

{ id:"102.3-03", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual extensão de arquivo é típica de uma biblioteca estática no Linux?",
  options:[".so",".a",".lib",".dll"], correct:1,
  explanation:"Bibliotecas estáticas terminam em .a (ex: libpthread.a); bibliotecas compartilhadas usam .so seguido de número de versão (ex: libpthread.so.0)." },

{ id:"102.3-04", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"O nome de uma biblioteca compartilhada, ou 'soname', é composto por quais três elementos?",
  options:["Nome do autor, versão do kernel e arquitetura","Nome da biblioteca (geralmente com prefixo lib), 'so' (shared object) e número de versão","Caminho absoluto, permissões e proprietário","Nome do pacote, distro e data de compilação"], correct:1,
  explanation:"Um soname segue o padrão: nome da biblioteca (com prefixo lib) + 'so' + número de versão, como em libpthread.so.0." },

{ id:"102.3-05", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Quais são dois diretórios comuns para armazenar bibliotecas compartilhadas no sistema, além de /lib e /lib64?",
  options:["/etc/lib e /opt/lib","/usr/lib e /usr/local/lib","/tmp/lib e /var/lib","/boot/lib e /home/lib"], correct:1,
  explanation:"Locais comuns para bibliotecas compartilhadas incluem /lib, /lib32, /lib64, /usr/lib e /usr/local/lib." },

{ id:"102.3-06", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual processo é responsável por resolver, em tempo de execução, as referências de um programa vinculado dinamicamente às suas bibliotecas compartilhadas?",
  options:["O kernel diretamente","O vinculador dinâmico (ld.so ou ld-linux.so)","O comando dpkg","O systemd"], correct:1,
  explanation:"O vinculador dinâmico (ld.so / ld-linux.so) resolve as referências às bibliotecas compartilhadas quando o programa é executado." },

{ id:"102.3-07", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual arquivo, em /etc/, costuma conter apenas uma linha 'include /etc/ld.so.conf.d/*.conf', delegando a configuração real para o diretório mencionado?",
  options:["/etc/ld.conf","/etc/ld.so.conf","/etc/library.conf","/etc/shared-libs.conf"], correct:1,
  explanation:"/etc/ld.so.conf normalmente contém apenas uma diretiva include apontando para os arquivos *.conf dentro de /etc/ld.so.conf.d/, onde ficam os caminhos reais." },

{ id:"102.3-08", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Após adicionar um novo caminho de biblioteca em um arquivo .conf dentro de /etc/ld.so.conf.d/, qual comando deve ser executado para que a mudança tenha efeito?",
  options:["ldd -update","ldconfig","source /etc/ld.so.conf","systemctl reload ld.so"], correct:1,
  explanation:"O comando ldconfig lê os arquivos de configuração de caminho de biblioteca, recria os links simbólicos necessários e atualiza o cache /etc/ld.so.cache." },

{ id:"102.3-09", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual opção do ldconfig exibe os números de versão das bibliotecas, nomes de diretórios e os vínculos (links) criados durante a execução?",
  options:["-p, --print-cache","-v, --verbose","-l, --list","-d, --debug"], correct:1,
  explanation:"ldconfig -v (--verbose) exibe detalhes dos vínculos criados entre os nomes gerais (sonames) e os arquivos reais das bibliotecas durante a execução." },

{ id:"102.3-10", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual opção do ldconfig exibe a lista de diretórios e bibliotecas candidatas atualmente armazenadas no cache (/etc/ld.so.cache)?",
  options:["-v, --verbose","-p, --print-cache","-r, --root","-N, --no-checking"], correct:1,
  explanation:"ldconfig -p (--print-cache) exibe o conteúdo atual do cache /etc/ld.so.cache, listando as bibliotecas e seus caminhos reais." },

{ id:"102.3-11", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual variável de ambiente permite adicionar temporariamente caminhos de busca para bibliotecas compartilhadas, de forma análoga ao PATH para executáveis?",
  options:["LD_PATH","LIBRARY_PATH","LD_LIBRARY_PATH","SO_PATH"], correct:2,
  explanation:"LD_LIBRARY_PATH é uma lista de diretórios separados por dois-pontos (:) onde o vinculador dinâmico também buscará bibliotecas compartilhadas, de forma análoga ao PATH." },

{ id:"102.3-12", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual comando remove a variável de ambiente LD_LIBRARY_PATH da sessão atual do shell?",
  options:["unset LD_LIBRARY_PATH","rm $LD_LIBRARY_PATH","export LD_LIBRARY_PATH=","clear LD_LIBRARY_PATH"], correct:0,
  explanation:"O comando unset LD_LIBRARY_PATH remove completamente a variável de ambiente da sessão atual do shell." },

{ id:"102.3-13", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual comando lista as bibliotecas compartilhadas das quais um executável específico depende, junto com os endereços de memória onde são carregadas?",
  options:["ldconfig -p","ldd /caminho/do/executavel","nm /caminho/do/executavel","file /caminho/do/executavel"], correct:1,
  explanation:"ldd <executável> mostra todas as bibliotecas compartilhadas requeridas pelo programa, junto com o caminho de cada uma e o endereço onde é carregada." },

{ id:"102.3-14", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual opção do comando ldd lista as dependências diretas que estão vinculadas, mas não são efetivamente utilizadas pelo programa?",
  options:["-r, --recursive","-u, --unused","-v, --verbose","-d, --data-relocs"], correct:1,
  explanation:"ldd -u (ou --unused) lista as dependências diretas que foram vinculadas ao binário (marcadas como NEEDED) mas não são de fato usadas em tempo de execução." },

{ id:"102.3-15", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Como o Windows chama o equivalente de uma biblioteca compartilhada do Linux?",
  options:["EXE","SYS","DLL (Dynamic Link Library)","BIN"], correct:2,
  explanation:"No Windows, o conceito equivalente a uma biblioteca compartilhada é chamado de DLL (Dynamic Link Library, biblioteca de vínculo dinâmico)." },

{ id:"102.3-16", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Por que ldconfig geralmente exige privilégios de root para ser executado?",
  options:["Porque manipula partições de disco","Porque precisa de acesso de escrita ao arquivo de cache /etc/ld.so.cache, pertencente ao root","Porque reinicia o sistema automaticamente","Porque altera permissões de todos os arquivos do sistema"], correct:1,
  explanation:"O ldconfig precisa gravar no arquivo /etc/ld.so.cache, que pertence ao usuário root, exigindo privilégios administrativos (sudo) para ser executado." },

{ id:"102.3-17", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"A glibc (biblioteca GNU C) é um exemplo do quê?",
  options:["Um gerenciador de pacotes","Uma biblioteca estática obrigatória no kernel","Uma biblioteca compartilhada amplamente usada por programas em C/C++","Um sistema de arquivos especial"], correct:2,
  explanation:"A glibc é uma biblioteca compartilhada fundamental, fornecendo funções padrão da linguagem C usadas por praticamente todos os programas em sistemas Linux." },

{ id:"102.3-18", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Em um sistema Debian, ao executar 'ls -l /lib/x86_64-linux-gnu/libc.so.6', o resultado é um link simbólico. Para onde ele normalmente aponta?",
  options:["Para /dev/null","Para o arquivo real da biblioteca com o número exato de versão, como libc-2.24.so","Para o diretório /usr/lib","Para o arquivo executável do dpkg"], correct:1,
  explanation:"Nomes gerais como libc.so.6 costumam ser links simbólicos apontando para o arquivo real, que inclui o número exato da versão, como libc-2.24.so." },

{ id:"102.3-19", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Qual exemplo de biblioteca compartilhada permite a edição de linhas de comando enquanto são digitadas, incluindo suporte a modos de edição Emacs e vi?",
  options:["libcrypt","libcurl","libreadline","libpcre"], correct:2,
  explanation:"libreadline permite a edição interativa de linhas de comando, com suporte para os modos de edição Emacs e vi, sendo usada por shells e outros utilitários interativos." },

{ id:"102.3-20", subtopic:"102.3", subtopicName:"Controle de bibliotecas compartilhadas",
  question:"Para tornar permanente a definição da variável LD_LIBRARY_PATH para todos os shells de um usuário, onde a linha 'export LD_LIBRARY_PATH=...' deve ser adicionada?",
  options:["Em /etc/fstab","Em um script de inicialização do Bash, como ~/.bashrc","No arquivo /etc/ld.so.conf","No crontab do usuário"], correct:1,
  explanation:"Para persistir a variável entre sessões, a linha export deve ser adicionada a um script de inicialização do shell, como ~/.bashrc ou /etc/bash.bashrc." },

// ===================== 102.4 — Utilização do sistema de pacotes Debian (peso 3) =====================
{ id:"102.4-01", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando instala um pacote .deb local chamado pacote.deb usando o dpkg?",
  options:["dpkg -i pacote.deb","dpkg -a pacote.deb","dpkg install pacote.deb","dpkg --add pacote.deb"], correct:0,
  explanation:"dpkg -i <arquivo.deb> instala (ou atualiza, se já existir versão anterior) o pacote Debian especificado." },

{ id:"102.4-02", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"O dpkg, ao detectar que faltam dependências para um pacote, é capaz de resolvê-las e instalá-las automaticamente?",
  options:["Sim, sempre que houver conexão com a internet","Não — o dpkg apenas lista as dependências ausentes; cabe ao usuário (ou ao apt) resolvê-las","Sim, mas apenas para pacotes do repositório oficial","Não, o dpkg se recusa a sequer mostrar quais dependências faltam"], correct:1,
  explanation:"O dpkg verifica e lista dependências ausentes, mas não as resolve automaticamente; essa resolução automática é função do apt/apt-get." },

{ id:"102.4-03", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando lista todos os arquivos instalados por um pacote específico, por exemplo o pacote 'unrar'?",
  options:["dpkg -L unrar","dpkg -l unrar","dpkg -c unrar","dpkg --files unrar"], correct:0,
  explanation:"dpkg -L <pacote> imprime a lista completa de arquivos instalados por aquele pacote no sistema." },

{ id:"102.4-04", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando descobre a qual pacote pertence o arquivo /usr/bin/unrar-nonfree, já instalado no sistema?",
  options:["dpkg-query -S /usr/bin/unrar-nonfree","dpkg -i /usr/bin/unrar-nonfree","apt-cache show /usr/bin/unrar-nonfree","dpkg -L /usr/bin/unrar-nonfree"], correct:0,
  explanation:"dpkg-query -S <arquivo> (search) identifica qual pacote instalado fornece aquele arquivo específico." },

{ id:"102.4-05", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando lista todos os pacotes atualmente selecionados/instalados pelo dpkg no sistema?",
  options:["dpkg --list-all","dpkg --get-selections","dpkg -qa","dpkg --show-installed"], correct:1,
  explanation:"dpkg --get-selections lista todos os pacotes que o dpkg gerencia no sistema, junto com seu estado (install, deinstall, etc)." },

{ id:"102.4-06", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual utilitário re-executa o script de pós-instalação de um pacote já instalado, útil para corrigir um arquivo de configuração corrompido ou alterar respostas dadas anteriormente?",
  options:["dpkg-repair","apt-get fix-config","dpkg-reconfigure","dpkg --reinstall"], correct:2,
  explanation:"dpkg-reconfigure <pacote> faz backup das configurações antigas e re-executa o script pós-instalação como se o pacote tivesse sido instalado pela primeira vez." },

{ id:"102.4-07", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual é a relação entre o APT e o dpkg?",
  options:["O APT substitui completamente o dpkg","O APT é um 'front-end' que simplifica operações e resolve lacunas do dpkg, como a resolução automática de dependências","O dpkg é mais moderno e substitui o APT","Eles são totalmente independentes e incompatíveis entre si"], correct:1,
  explanation:"O APT não substitui o dpkg; ele atua como front-end, adicionando recursos como resolução automática de dependências e gerenciamento de repositórios." },

{ id:"102.4-08", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Antes de instalar ou atualizar pacotes com o APT, qual comando deve ser executado para atualizar o índice local de pacotes?",
  options:["apt-get install --refresh","apt-get update","apt-get upgrade","apt-get sync"], correct:1,
  explanation:"apt-get update (ou apt update) baixa as informações mais recentes sobre pacotes disponíveis nos repositórios configurados, sem instalar nada ainda." },

{ id:"102.4-09", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando remove um pacote, mas mantém seus arquivos de configuração no sistema?",
  options:["apt-get purge pacote","apt-get remove pacote","apt-get clean pacote","apt-get autoremove pacote"], correct:1,
  explanation:"apt-get remove desinstala o pacote mas mantém os arquivos de configuração; para removê-los também, usa-se apt-get purge ou apt-get remove --purge." },

{ id:"102.4-10", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando remove um pacote E todos os seus arquivos de configuração associados?",
  options:["apt-get remove pacote","apt-get purge pacote","apt-get clean pacote","apt-get install --remove-all pacote"], correct:1,
  explanation:"apt-get purge (ou apt-get remove --purge) remove o pacote junto com seus arquivos de configuração, diferente do remove simples." },

{ id:"102.4-11", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando tenta corrigir 'dependências quebradas' em um sistema baseado em Debian, instalando as dependências ausentes necessárias?",
  options:["apt-get install -f","apt-get --repair","apt-get fix-broken","dpkg --fix-deps"], correct:0,
  explanation:"apt-get install -f (--fix-broken) tenta consertar pacotes com dependências quebradas, instalando o que estiver faltando para restaurar a consistência do sistema." },

{ id:"102.4-12", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando atualiza TODOS os pacotes instalados para as versões mais recentes disponíveis nos repositórios (após apt-get update)?",
  options:["apt-get upgrade","apt-get update-all","apt-get refresh","apt-get install --all"], correct:0,
  explanation:"apt-get upgrade atualiza todos os pacotes instalados para a versão mais recente disponível, desde que o índice já tenha sido atualizado com apt-get update." },

{ id:"102.4-13", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Por padrão, em qual diretório os arquivos .deb são armazenados em cache local antes de serem instalados pelo APT?",
  options:["/tmp/apt","/var/cache/apt/archives","/var/lib/apt/cache","/usr/cache/deb"], correct:1,
  explanation:"Os pacotes .deb baixados ficam em cache em /var/cache/apt/archives antes da instalação; downloads parciais ficam no subdiretório partial/." },

{ id:"102.4-14", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando esvazia o cache local de pacotes .deb baixados pelo APT, liberando espaço em disco?",
  options:["apt-get clean","apt-get purge --cache","apt-get autoremove","apt-get vacuum"], correct:0,
  explanation:"apt-get clean remove o conteúdo de /var/cache/apt/archives e seu subdiretório partial/, liberando espaço ocupado por pacotes já instalados." },

{ id:"102.4-15", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual comando busca, no índice de pacotes do APT, todos os pacotes cujo nome ou descrição contenham um determinado padrão de texto?",
  options:["apt-cache search PADRAO","apt-get find PADRAO","dpkg --search PADRAO","apt-cache list PADRAO"], correct:0,
  explanation:"apt-cache search <padrão> retorna todos os pacotes cujo nome, descrição ou arquivos fornecidos contenham aquele padrão de busca." },

{ id:"102.4-16", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual arquivo dentro de /etc/apt/ armazena a lista de repositórios (fontes) usados pelo APT?",
  options:["repositories.conf","sources.list","apt.conf","packages.list"], correct:1,
  explanation:"/etc/apt/sources.list (e arquivos .list dentro de /etc/apt/sources.list.d/) armazenam as URLs e configurações dos repositórios usados pelo APT." },

{ id:"102.4-17", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Na linha 'deb http://us.archive.ubuntu.com/ubuntu/ disco main restricted' do sources.list, o que representa a palavra 'disco'?",
  options:["O tipo de pacote (binário)","O nome/codinome da distribuição (versão do Ubuntu) para a qual os pacotes são fornecidos","O protocolo de transferência","O componente do repositório"], correct:1,
  explanation:"'disco' é o codinome da distribuição (Ubuntu 19.04 'Disco Dingo'); a sintaxe é: tipo, URL, distribuição, e um ou mais componentes." },

{ id:"102.4-18", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual tipo de entrada no sources.list indica que o repositório fornece pacotes de código-fonte, em vez de binários pré-compilados?",
  options:["deb","deb-src","src-deb","source"], correct:1,
  explanation:"Enquanto 'deb' indica pacotes binários, 'deb-src' indica que aquela linha do repositório fornece pacotes de código-fonte (source packages)." },

{ id:"102.4-19", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Qual utilitário permite descobrir qual pacote (instalado ou NÃO instalado) fornece um determinado arquivo, como /usr/lib/x86_64-linux-gnu/libSDL2.so?",
  options:["dpkg-query -S","apt-file search","apt-get search","dpkg -L"], correct:1,
  explanation:"apt-file search <arquivo> busca em todos os pacotes do índice (instalados ou não) qual fornece aquele arquivo; dpkg-query -S só busca entre pacotes já instalados." },

{ id:"102.4-20", subtopic:"102.4", subtopicName:"Utilização do sistema de pacotes Debian",
  question:"Para que o apt-file possa pesquisar corretamente o conteúdo dos pacotes, qual comando deve ser executado após sua instalação, antes do primeiro uso?",
  options:["apt-file update","apt-file install","apt-file sync","apt-file index"], correct:0,
  explanation:"apt-file update atualiza o cache de conteúdo dos pacotes usado pelo apt-file, processo necessário antes de usar apt-file search ou apt-file list." },

// ===================== 102.5 — Utilização do sistema de pacotes RPM e YUM (peso 3) =====================
{ id:"102.5-01", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando instala um pacote RPM local chamado pacote.rpm?",
  options:["rpm -i pacote.rpm","rpm -a pacote.rpm","rpm install pacote.rpm","rpm --new pacote.rpm"], correct:0,
  explanation:"rpm -i <pacote.rpm> instala o pacote RPM especificado." },

{ id:"102.5-02", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm atualiza um pacote para uma versão mais recente, instalando-o normalmente caso não exista versão anterior no sistema?",
  options:["-F","-U","-e","-q"], correct:1,
  explanation:"rpm -U (upgrade) atualiza o pacote se já existir uma versão instalada, ou instala uma nova cópia caso contrário; -F (freshen) só atualiza se já houver uma versão anterior instalada." },

{ id:"102.5-03", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm garante que um pacote SÓ será atualizado se já existir uma versão anterior instalada, sem instalar uma cópia nova do zero?",
  options:["-U","-F","-i","-V"], correct:1,
  explanation:"rpm -F (freshen) só executa a atualização se já houver uma versão anterior instalada; caso contrário, não faz nada (diferente do -U, que instala mesmo sem versão prévia)." },

{ id:"102.5-04", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm remove ('erase') um pacote instalado, como em 'rpm -e wget'?",
  options:["-e","-r","-d","-x"], correct:0,
  explanation:"rpm -e <pacote> remove (erase) o pacote especificado do sistema." },

{ id:"102.5-05", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"O comando 'rpm -ivh pacote.rpm' combina quais três opções?",
  options:["Instalar, verbose e exibir barra de progresso com hashes (#)","Instalar, validar e mostrar histórico","Inspecionar, verificar e ajudar","Instalar, listar e ocultar saída"], correct:0,
  explanation:"-i instala o pacote, -v exibe saída detalhada (verbose) e -h exibe símbolos de hash (#) como indicador visual de progresso da instalação." },

{ id:"102.5-06", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando lista todos os pacotes RPM instalados no sistema?",
  options:["rpm -qa","rpm -la","rpm --list-all","rpm -ai"], correct:0,
  explanation:"rpm -qa (query all) lista todos os pacotes RPM atualmente instalados no sistema." },

{ id:"102.5-07", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm exibe informações detalhadas (versão, data de instalação, licença, resumo etc.) de um pacote já instalado?",
  options:["-qi","-ql","-qf","-qp"], correct:0,
  explanation:"rpm -qi <pacote> (query info) mostra informações detalhadas sobre um pacote instalado." },

{ id:"102.5-08", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm lista todos os arquivos contidos em um pacote instalado?",
  options:["-qi","-ql","-qa","-qc"], correct:1,
  explanation:"rpm -ql <pacote> (query list) lista todos os arquivos que pertencem àquele pacote instalado." },

{ id:"102.5-09", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual opção do rpm descobre a qual pacote pertence um arquivo específico já presente no sistema, como /usr/bin/unzip?",
  options:["-qf","-qi","-ql","-qp"], correct:0,
  explanation:"rpm -qf <caminho do arquivo> (query file) identifica o pacote instalado ao qual aquele arquivo pertence." },

{ id:"102.5-10", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Como consultar informações de um pacote .rpm que AINDA NÃO foi instalado, usando o arquivo local atom.x86_64.rpm?",
  options:["rpm -qi atom.x86_64.rpm","rpm -qip atom.x86_64.rpm","rpm -i --info atom.x86_64.rpm","rpm --query-pending atom.x86_64.rpm"], correct:1,
  explanation:"Para pacotes ainda não instalados, adiciona-se o parâmetro -p: rpm -qip <arquivo.rpm> mostra informações, e rpm -qlp <arquivo.rpm> lista arquivos do pacote não instalado." },

{ id:"102.5-11", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando do yum busca pacotes cujo nome ou resumo contenham um determinado padrão, por exemplo '7zip'?",
  options:["yum find 7zip","yum search 7zip","yum query 7zip","yum locate 7zip"], correct:1,
  explanation:"yum search <padrão> procura pacotes cujo nome ou resumo correspondam ao padrão fornecido." },

{ id:"102.5-12", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando do yum instala um pacote chamado p7zip, resolvendo automaticamente suas dependências a partir dos repositórios configurados?",
  options:["yum get p7zip","yum install p7zip","yum add p7zip","yum fetch p7zip"], correct:1,
  explanation:"yum install <pacote> busca o pacote e suas dependências nos repositórios configurados e instala tudo automaticamente." },

{ id:"102.5-13", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando do yum verifica se há atualizações disponíveis para todos os pacotes instalados, sem instalar nada?",
  options:["yum check-update","yum update --dry-run","yum verify","yum status"], correct:0,
  explanation:"yum check-update (sem nome de pacote) verifica atualizações disponíveis para todos os pacotes instalados, sem aplicá-las." },

{ id:"102.5-14", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Como descobrir, usando yum, qual pacote fornece o arquivo (ou biblioteca) libgimpui-2.0.so.0, necessário como dependência?",
  options:["yum whatprovides libgimpui-2.0.so.0","yum find-package libgimpui-2.0.so.0","yum query libgimpui-2.0.so.0","yum dependency libgimpui-2.0.so.0"], correct:0,
  explanation:"yum whatprovides <arquivo> identifica qual pacote disponível nos repositórios fornece aquele arquivo ou biblioteca específica." },

{ id:"102.5-15", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Em qual diretório ficam armazenados os arquivos .repo que definem os repositórios usados pelo yum (e também pelo dnf)?",
  options:["/etc/yum.conf.d/","/etc/yum.repos.d/","/var/lib/yum/repos/","/usr/share/yum/repos/"], correct:1,
  explanation:"Cada repositório é representado por um arquivo .repo dentro de /etc/yum.repos.d/, tanto para o yum quanto para o dnf (que usa o mesmo local)." },

{ id:"102.5-16", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"O dnf (Dandified YUM), usado no Fedora, é descrito no material como o quê em relação ao yum?",
  options:["Um substituto totalmente incompatível com o yum","Um fork do yum, com muitos comandos e parâmetros semelhantes","Uma ferramenta exclusiva para gerenciar contêineres","Um front-end gráfico para o rpm"], correct:1,
  explanation:"O dnf é um fork do yum, mantendo grande similaridade de comandos e parâmetros, sendo o gerenciador de pacotes padrão em distribuições como o Fedora." },

{ id:"102.5-17", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando do dnf descobre qual pacote fornece um arquivo específico, equivalente ao 'yum whatprovides'?",
  options:["dnf whatprovides FILENAME","dnf provides FILENAME","dnf find FILENAME","dnf locate FILENAME"], correct:1,
  explanation:"dnf provides <arquivo> é o comando equivalente ao 'yum whatprovides', identificando qual pacote fornece determinado arquivo." },

{ id:"102.5-18", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual é a ferramenta de gerenciamento de pacotes padrão usada no SUSE Linux e openSUSE, equivalente em funcionalidade ao apt e ao yum?",
  options:["pacman","zypper","portage","apk"], correct:1,
  explanation:"O zypper é o gerenciador de pacotes padrão do SUSE Linux e openSUSE, com recursos similares ao apt e ao yum, incluindo resolução automática de dependências." },

{ id:"102.5-19", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual comando do zypper busca, entre os pacotes JÁ INSTALADOS, por aqueles que contenham 'firefox' no nome?",
  options:["zypper se firefox","zypper se -i firefox","zypper in firefox","zypper search --installed firefox"], correct:1,
  explanation:"zypper se -i <padrão> (search --installed) busca apenas entre os pacotes já instalados que correspondam ao padrão." },

{ id:"102.5-20", subtopic:"102.5", subtopicName:"Utilização do sistema de pacotes RPM e YUM",
  question:"Qual utilitário converte um arquivo de pacote RPM em um arquivo cpio, permitindo extrair seu conteúdo sem instalar o pacote?",
  options:["rpm2cpio","rpmextract","cpio2rpm","unrpm"], correct:0,
  explanation:"rpm2cpio converte o conteúdo de um pacote .rpm para o formato cpio, possibilitando extrair os arquivos do pacote (por exemplo combinando com 'cpio -idmv') sem instalá-lo de fato." },

// ===================== 102.6 — Linux virtualizado (peso 1) =====================
{ id:"102.6-01", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"O que é um hipervisor de Tipo 1 (bare-metal), como o Xen?",
  options:["Um hipervisor que só funciona dentro de outro sistema operacional","Um hipervisor que não depende de um sistema operacional subjacente, podendo a máquina inicializar diretamente nele","Um software exclusivo para containers","Um tipo de driver de rede virtual"], correct:1,
  explanation:"Hipervisores Tipo 1 (bare-metal), como o Xen, não dependem de um SO hospedeiro; o computador pode inicializar diretamente neles." },

{ id:"102.6-02", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Por que o KVM é descrito como um hipervisor tanto de Tipo 1 quanto de Tipo 2?",
  options:["Porque tem duas versões distintas, uma para cada tipo","Porque precisa de um Linux genérico para funcionar, mas se integra ao kernel atuando como hipervisor bare-metal","Porque só funciona em containers Docker","Porque é exclusivo para arquiteturas ARM"], correct:1,
  explanation:"O KVM precisa de um sistema Linux para funcionar (característica de Tipo 2), mas se integra ao kernel e atua efetivamente como um hipervisor bare-metal (Tipo 1)." },

{ id:"102.6-03", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Por que o VirtualBox é classificado como um hipervisor de Tipo 2?",
  options:["Porque suporta apenas 2 máquinas virtuais simultâneas","Porque requer um sistema operacional hospedeiro subjacente para ser executado","Porque foi a segunda versão lançada pela Oracle","Porque usa apenas 2 núcleos de CPU"], correct:1,
  explanation:"O VirtualBox precisa de um sistema operacional hospedeiro (Linux, macOS ou Windows) já em execução para funcionar, característica de um hipervisor Tipo 2." },

{ id:"102.6-04", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"O que é a 'migração ao vivo' (live migration) de uma máquina virtual?",
  options:["A reinstalação completa do sistema convidado","A movimentação de uma VM de um hipervisor para outro enquanto o sistema convidado permanece em execução","A atualização do kernel do hospedeiro","A clonagem de uma VM para backup offline"], correct:1,
  explanation:"A migração ao vivo permite mover uma máquina virtual em execução de um hipervisor para outro sem desligá-la, ao contrário de migrações que exigem o convidado totalmente desligado." },

{ id:"102.6-05", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Em um convidado totalmente virtualizado (HardwareVM), o sistema operacional convidado tem conhecimento de que está sendo executado em uma máquina virtual?",
  options:["Sim, sempre","Não, ele não sabe que é uma instância de máquina virtual em execução","Apenas se o cloud-init estiver instalado","Apenas em convidados Windows"], correct:1,
  explanation:"Em um convidado totalmente virtualizado, nenhum driver adicional traduz instruções para o hardware simulado; o SO convidado não percebe que está virtualizado." },

{ id:"102.6-06", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Quais extensões de CPU x86 precisam estar habilitadas na BIOS/UEFI para suportar convidados totalmente virtualizados?",
  options:["Intel VT-x ou AMD-V","Intel HT ou AMD FX","Intel SGX ou AMD PSP","Intel AVX ou AMD 3DNow"], correct:0,
  explanation:"As extensões de virtualização Intel VT-x (Intel) ou AMD-V (AMD) precisam estar habilitadas no firmware para permitir a virtualização total eficiente em hardware x86." },

{ id:"102.6-07", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"O que caracteriza um convidado paravirtualizado (PVM)?",
  options:["Ele usa apenas hardware emulado, sem qualquer driver especial","Ele está ciente de ser uma VM e usa um kernel modificado com drivers convidados especiais para melhor desempenho","Ele não pode ser migrado entre hipervisores","Ele exige sempre virtualização total habilitada na CPU"], correct:1,
  explanation:"Um convidado paravirtualizado sabe que está em uma VM e usa drivers convidados especiais (como os do projeto Virtio) para obter melhor desempenho de E/S do que a virtualização total." },

{ id:"102.6-08", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual projeto fornece os drivers convidados usados por máquinas virtuais KVM para melhor desempenho de E/S?",
  options:["Virtio","Xenbus","VMware Tools","Hyper-V Integration"], correct:0,
  explanation:"O KVM utiliza drivers do projeto Virtio para fornecer melhor desempenho de E/S de disco e rede em convidados paravirtualizados ou híbridos." },

{ id:"102.6-09", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual arquivo armazena o D-Bus Machine ID de um sistema Linux, que deve ser único para cada máquina (incluindo VMs clonadas)?",
  options:["/etc/hostname","/etc/machine-id","/etc/dbus/id","/var/lib/machine-id"], correct:1,
  explanation:"/etc/machine-id armazena o identificador único da máquina usado pelo D-Bus; VMs clonadas do mesmo template podem compartilhar acidentalmente esse ID, causando instabilidade." },

{ id:"102.6-10", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Como gerar um novo D-Bus Machine ID em uma máquina virtual clonada que compartilha o mesmo ID de outra VM?",
  options:["systemctl regenerate machine-id","sudo rm -f /etc/machine-id && sudo dbus-uuidgen --ensure=/etc/machine-id","dbus-reset --new-id","echo random > /etc/machine-id"], correct:1,
  explanation:"Remove-se o arquivo existente e usa-se dbus-uuidgen --ensure=/etc/machine-id para gerar e gravar um novo identificador único." },

{ id:"102.6-11", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual comando gera um novo par de chaves SSH públicas e privadas em um sistema, usado para acesso seguro a servidores na nuvem?",
  options:["ssh-keygen","ssh-copy-id","ssh-add","gpg --gen-key"], correct:0,
  explanation:"ssh-keygen cria um novo par de chaves SSH (pública e privada), seguindo as instruções interativas do utilitário." },

{ id:"102.6-12", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual comando copia uma chave SSH pública para o arquivo ~/.ssh/authorized_keys de um servidor remoto, facilitando a autenticação sem senha?",
  options:["scp ~/.ssh/id_rsa.pub user@servidor:~/.ssh/","ssh-copy-id -i <chave_publica> user@servidor","ssh-add user@servidor","rsync ~/.ssh/ user@servidor:~/.ssh/"], correct:1,
  explanation:"ssh-copy-id copia a chave pública especificada para o arquivo ~/.ssh/authorized_keys do servidor remoto, ajustando as permissões corretas automaticamente." },

{ id:"102.6-13", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Quais são as permissões recomendadas, respectivamente, para uma chave SSH privada e para uma chave SSH pública?",
  options:["0644 e 0600","0600 e 0644","0700 e 0700","0666 e 0444"], correct:1,
  explanation:"A chave privada deve ter permissão 0600 (somente o proprietário lê/escreve) e a chave pública 0644, conforme as boas práticas de segurança do SSH." },

{ id:"102.6-14", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"O que é o cloud-init e qual formato de arquivo ele utiliza para pré-configurar sistemas?",
  options:["Um firewall para nuvem, configurado em XML","Uma ferramenta neutra de fornecedor para pré-configurar implantações Linux na nuvem, usando arquivos YAML (cloud-config)","Um hipervisor leve baseado em containers","Um protocolo de criptografia para discos em nuvem"], correct:1,
  explanation:"O cloud-init é uma ferramenta independente de fornecedor que usa arquivos de texto simples em YAML (formato cloud-config) para pré-configurar rede, pacotes, chaves SSH, usuários etc. na inicialização." },

{ id:"102.6-15", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Além de máquinas virtuais, para que outro tipo de tecnologia o cloud-init também pode ser usado, segundo o material?",
  options:["Apenas para impressoras de rede","Para pré-configurar contêineres, como contêineres LXD Linux, antes da implantação","Exclusivamente para switches de rede","Para configurar BIOS/UEFI remotamente"], correct:1,
  explanation:"O cloud-init não se limita a VMs; também pode ser usado para pré-configurar contêineres, como os contêineres LXD Linux, antes de serem implantados." },

{ id:"102.6-16", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual é a principal diferença entre um contêiner e uma máquina virtual tradicional?",
  options:["Contêineres emulam um computador inteiro, assim como VMs","Um contêiner usa apenas o software suficiente para executar a aplicação, com muito menos sobrecarga do que emular um computador inteiro","VMs são sempre mais rápidas que contêineres","Contêineres não podem ser migrados entre hosts"], correct:1,
  explanation:"Enquanto uma VM emula um computador inteiro, um contêiner usa apenas o software necessário para a aplicação, resultando em muito menos overhead de recursos." },

{ id:"102.6-17", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual mecanismo do kernel Linux é usado pelas tecnologias de contêiner (como Docker e LXC) para particionar recursos como memória, CPU e banda de rede entre aplicações?",
  options:["namespaces apenas","cgroups (control groups)","SELinux","systemd-nspawn exclusivamente"], correct:1,
  explanation:"Os cgroups (control groups) permitem particionar e limitar recursos do sistema (memória, CPU, E/S) para um aplicativo ou grupo de aplicativos, base da tecnologia de contêineres." },

{ id:"102.6-18", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Citados no material como exemplos de tecnologias de contêiner para Linux, quais das opções abaixo são mencionadas?",
  options:["Docker, Kubernetes, LXD/LXC e systemd-nspawn","VirtualBox, VMware e Hyper-V","GRUB, LILO e SYSLINUX","Xen, KVM e QEMU"], correct:0,
  explanation:"O material cita Docker, Kubernetes, LXD/LXC, systemd-nspawn e OpenShift como exemplos de tecnologias de contêiner disponíveis para Linux." },

{ id:"102.6-19", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"No contexto de IaaS (Infraestrutura como Serviço), o que geralmente determina o custo das 'instâncias de computação' cobrado por provedores de nuvem?",
  options:["O número de usuários cadastrados","O tempo de CPU usado pela infraestrutura baseada em nuvem","O tamanho da tela do monitor administrativo","A quantidade de e-mails enviados pelo servidor"], correct:1,
  explanation:"Provedores de IaaS cobram com base no tempo de CPU consumido pelas instâncias de computação (máquinas virtuais provisionadas), entre outros fatores." },

{ id:"102.6-20", subtopic:"102.6", subtopicName:"Linux virtualizado",
  question:"Qual comando pode ser usado para verificar se a CPU do sistema possui as flags de virtualização vmx (Intel) ou svm (AMD) habilitadas?",
  options:["lscpu --virt","grep -E \"vmx|svm\" /proc/cpuinfo","cat /sys/virt/enabled","virsh capabilities --check"], correct:1,
  explanation:"Executar grep -E \"vmx|svm\" /proc/cpuinfo revela se a CPU expõe as flags de virtualização habilitadas (vmx para Intel VT-x, svm para AMD-V)." },

];
