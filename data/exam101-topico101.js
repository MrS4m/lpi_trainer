// LPIC-1 Exame 101 — Tópico 101: Arquitetura de Sistema
// Peso oficial: 101.1=2, 101.2=3, 101.3=3 (total tópico = 8)
const EXAM101_TOPICO101 = [

// ===================== 101.1 — Identificar e editar configurações de hardware (peso 2) =====================
{ id:"101.1-01", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual comando lista todos os dispositivos atualmente conectados ao barramento PCI de uma máquina Linux?",
  options:["lsusb","lspci","lsmod","lsblk"], correct:1,
  explanation:"lspci mostra todos os dispositivos conectados ao barramento PCI (Peripheral Component Interconnect), como controladores de disco e placas de vídeo." },

{ id:"101.1-02", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual opção do comando lspci mostra o módulo de kernel atualmente em uso por um dispositivo específico?",
  options:["-v","-k","-t","-d"], correct:1,
  explanation:"A opção -k (junto com -s para selecionar o dispositivo) exibe 'kernel driver in use' e 'kernel modules' para o dispositivo PCI indicado." },

{ id:"101.1-03", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual comando exibe os dispositivos USB conectados à máquina em forma de árvore hierárquica de barramentos?",
  options:["lsusb -t","lsusb -v","lsusb -d","lsusb -s"], correct:0,
  explanation:"A opção -t do lsusb mostra os mapeamentos do dispositivo USB atual como uma árvore hierárquica de barramentos, portas e drivers." },

{ id:"101.1-04", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"No comando lsusb -v -d 1781:0c9f, o que representa o valor 1781:0c9f?",
  options:["O número do barramento e da porta","O ID de vendor e de produto do dispositivo","O endereço de memória do driver","O número de série do dispositivo"], correct:1,
  explanation:"A opção -d do lsusb filtra por ID de vendor:produto (idVendor:idProduct), permitindo inspecionar um dispositivo específico." },

{ id:"101.1-05", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"O comando lsmod exibe módulos do kernel carregados em três colunas. O que a coluna 'Used by' representa?",
  options:["O tamanho do módulo em bytes","Os módulos que dependem do módulo listado","O usuário que carregou o módulo","O tempo de execução do módulo"], correct:1,
  explanation:"'Used by' mostra quais outros módulos dependem daquele módulo para funcionar corretamente (ex: módulos snd_* interdependentes)." },

{ id:"101.1-06", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual comando deve ser usado para descarregar (remover) um módulo do kernel e seus módulos relacionados, desde que não estejam em uso?",
  options:["modinfo -r","rmmod -a","modprobe -r","insmod -d"], correct:2,
  explanation:"modprobe -r <módulo> descarrega o módulo indicado e seus módulos relacionados, desde que não estejam sendo usados por um processo em execução." },

{ id:"101.1-07", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Uma tentativa de executar 'modprobe -r bluetooth' resulta no erro 'Module bluetooth is in use'. Qual é a causa mais provável?",
  options:["O módulo não existe no kernel","O módulo está sendo usado por um processo em execução","Falta privilégio de root","O módulo está em blacklist"], correct:1,
  explanation:"O modprobe -r só remove módulos que não estão em uso; o erro indica que algum processo ainda depende do módulo bluetooth." },

{ id:"101.1-08", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual comando exibe a descrição, autor, licença, dependências e parâmetros disponíveis de um módulo do kernel?",
  options:["modinfo","lsmod","depmod","modprobe -l"], correct:0,
  explanation:"modinfo <módulo> mostra metadados completos do módulo; a opção -p restringe a saída apenas aos parâmetros disponíveis." },

{ id:"101.1-09", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Para impedir permanentemente que o módulo 'nouveau' seja carregado automaticamente (por exemplo, ao instalar o driver proprietário nvidia), qual arquivo de configuração deve receber a linha 'blacklist nouveau'?",
  options:["/etc/modules.conf","/etc/modprobe.d/blacklist.conf","/etc/sysctl.conf","/etc/udev/rules.d/blacklist.conf"], correct:1,
  explanation:"Arquivos dentro de /etc/modprobe.d/ (como blacklist.conf) controlam quais módulos não devem ser carregados automaticamente pelo kernel." },

{ id:"101.1-10", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual diretório pseudo-sistema de arquivos é montado em RAM e tem o propósito específico de armazenar informações de dispositivo e dados do kernel relacionados ao hardware?",
  options:["/dev/","/sys/","/etc/","/boot/"], correct:1,
  explanation:"/sys/ é um pseudosistema de arquivos voltado especificamente a informações de dispositivos e dados de hardware do kernel, usado inclusive pelo udev." },

{ id:"101.1-11", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Diferente de /sys/, o diretório /proc/ também armazena informações sobre o quê, além de dados de hardware?",
  options:["Pacotes instalados","Processos em execução e estruturas de dados do kernel","Usuários cadastrados no sistema","Arquivos de configuração de rede"], correct:1,
  explanation:"/proc/ contém informações sobre diversas estruturas de dados do kernel, incluindo processos em execução, além de dados de hardware." },

{ id:"101.1-12", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual arquivo dentro de /proc/ lista informações detalhadas sobre a(s) CPU(s) do sistema, incluindo eventuais vulnerabilidades conhecidas (bugs)?",
  options:["/proc/meminfo","/proc/cpuinfo","/proc/version","/proc/devices"], correct:1,
  explanation:"/proc/cpuinfo detalha modelo, flags e bugs conhecidos da CPU, como a linha 'bugs: cpu_meltdown' usada para detectar vulnerabilidade Meltdown." },

{ id:"101.1-13", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual arquivo em /proc/ lista os canais de DMA (Direct Memory Access) atualmente registrados e em uso?",
  options:["/proc/ioports","/proc/dma","/proc/interrupts","/proc/modules"], correct:1,
  explanation:"/proc/dma lista os canais de DMA registrados, enquanto /proc/ioports lista as regiões de portas de E/S e /proc/interrupts lista IRQs por dispositivo." },

{ id:"101.1-14", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual subsistema é responsável por criar dinamicamente os arquivos de dispositivos removíveis em /dev/ quando estes são conectados (hotplug)?",
  options:["systemd","udev","dbus","modprobe"], correct:1,
  explanation:"O udev capta eventos do kernel ao detectar hardware e cria dinamicamente os arquivos correspondentes em /dev/ usando regras predefinidas em /etc/udev/rules.d/." },

{ id:"101.1-15", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"O termo 'coldplug', usado em relação ao udev, refere-se a:",
  options:["Dispositivos detectados durante a inicialização da máquina","Dispositivos conectados a quente, com o sistema já em execução","Dispositivos com defeito de fábrica","Dispositivos sem driver disponível"], correct:0,
  explanation:"Coldplug é a detecção e configuração de dispositivos já presentes no momento da inicialização do sistema; hotplug refere-se a dispositivos conectados enquanto o sistema já está rodando." },

{ id:"101.1-16", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Em uma máquina baseada em ARM, como o Raspberry Pi, por que o comando lspci normalmente não está disponível ou é inútil?",
  options:["O kernel ARM não suporta o comando lspci","Essas máquinas geralmente não possuem barramento PCI","lspci só funciona com root","O Raspberry Pi não tem sistema de arquivos /proc"], correct:1,
  explanation:"Diferente da maioria das máquinas x86, placas como o Raspberry Pi não possuem barramento PCI, tornando o lspci sem utilidade nesse contexto." },

{ id:"101.1-17", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Em um roteador Linux sem nenhum outro dispositivo de bloco convencional, ao conectar um HD USB externo, qual nome de dispositivo esse disco provavelmente receberá em /dev/?",
  options:["/dev/usb0","/dev/hda","/dev/sda","/dev/usbhd0"], correct:2,
  explanation:"Kernels Linux modernos identificam discos USB como dispositivos SATA; na ausência de outro disco convencional, o arquivo correspondente será /dev/sda." },

{ id:"101.1-18", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"No utilitário de configuração da BIOS/UEFI, ajustar o IRQ e o DMA de um dispositivo refere-se a quê?",
  options:["Configurações de rede do dispositivo","Recursos de hardware usados pelo dispositivo para comunicação com a CPU","Permissões de acesso ao dispositivo","Velocidade de clock da CPU"], correct:1,
  explanation:"IRQ (interrupção) e DMA (acesso direto à memória) são recursos de hardware alocados a dispositivos para comunicação eficiente com o sistema; ajustá-los pode ser necessário para resolver conflitos." },

{ id:"101.1-19", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Para tornar persistentes os parâmetros personalizados de um módulo do kernel após reinicializações, em qual diretório devem ser criados arquivos .conf?",
  options:["/etc/sysconfig/","/etc/modprobe.d/","/etc/sysctl.d/","/etc/default/"], correct:1,
  explanation:"Arquivos .conf dentro de /etc/modprobe.d/ (ou /etc/modprobe.conf) tornam permanentes os parâmetros personalizados passados a módulos do kernel." },

{ id:"101.1-20", subtopic:"101.1", subtopicName:"Identificar e editar configurações de hardware",
  question:"Qual é a função geral do D-Bus em um sistema Linux moderno, no contexto de hardware e dispositivos?",
  options:["Gerenciar partições de disco","Fornecer um barramento de comunicação entre processos e serviços do sistema, incluindo eventos de hardware","Compactar módulos do kernel","Substituir o udev em distribuições recentes"], correct:1,
  explanation:"O D-Bus é um mecanismo de comunicação entre processos (IPC) usado por diversos componentes do sistema, incluindo a propagação de eventos relacionados a dispositivos." },

// ===================== 101.2 — Início (boot) do sistema (peso 3) =====================
{ id:"101.2-01", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual é a sequência correta dos primeiros estágios de inicialização em uma máquina x86 com BIOS?",
  options:["POST → carrega 1º estágio do bootloader do MBR → 2º estágio carrega o kernel","Kernel → BIOS → POST → bootloader","Bootloader → POST → kernel → init","UEFI → MBR → POST → kernel"], correct:0,
  explanation:"A sequência é: POST identifica falhas de hardware, a BIOS carrega o 1º estágio do bootloader a partir do MBR, e este chama o 2º estágio, que apresenta opções e carrega o kernel." },

{ id:"101.2-02", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"O que é o MBR (Master Boot Record)?",
  options:["Os últimos 512 bytes de um disco","Os primeiros 512 bytes de um disco com esquema de partição DOS, contendo o 1º estágio do bootloader e a tabela de partições","Um arquivo de configuração do GRUB","A partição EFI do sistema"], correct:1,
  explanation:"O MBR ocupa os primeiros 512 bytes de um disco com esquema de partição DOS; contém o primeiro estágio do bootloader (440 bytes) e a tabela de partições." },

{ id:"101.2-03", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Diferente da BIOS, a UEFI não depende do MBR e armazena suas configurações onde?",
  options:["No disco rígido principal","Na memória não-volátil (NVRAM) da placa-mãe","No initramfs","No arquivo /etc/fstab"], correct:1,
  explanation:"A UEFI utiliza configurações armazenadas na NVRAM da placa-mãe para localizar os aplicativos EFI a serem executados, sem depender do MBR." },

{ id:"101.2-04", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Em qual partição/sistema de arquivos os aplicativos EFI (como bootloaders compatíveis com UEFI) ficam armazenados?",
  options:["Na partição swap","Na EFI System Partition (ESP), geralmente formatada em FAT32","No MBR","No diretório /boot/efi montado em ext4"], correct:1,
  explanation:"Os aplicativos EFI ficam na EFI System Partition (ESP), localizada em um dispositivo de armazenamento com sistema de arquivos compatível, normalmente FAT32." },

{ id:"101.2-05", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual parâmetro de kernel é usado para definir manualmente qual dispositivo/partição contém o sistema de arquivos raiz, por exemplo root=/dev/sda3?",
  options:["init=","rootflags=","root=","boot="], correct:2,
  explanation:"O parâmetro root= define a partição raiz a ser usada pelo kernel, diferente (ou em complemento) da configurada no bootloader." },

{ id:"101.2-06", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual parâmetro de kernel monta o sistema de arquivos raiz como somente leitura na inicialização inicial?",
  options:["ro","rw","quiet","single"], correct:0,
  explanation:"O parâmetro 'ro' torna a montagem inicial do sistema de arquivos raiz somente para leitura; 'rw' permite escrita." },

{ id:"101.2-07", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual parâmetro de kernel limita a quantidade de RAM disponível ao sistema, útil para limitar recursos de uma VM convidada?",
  options:["maxcpus=","mem=","vga=","nosmp"], correct:1,
  explanation:"O parâmetro mem= (ex: mem=512M) define a quantidade de RAM disponível para o sistema, útil para limitar recursos de máquinas virtuais." },

{ id:"101.2-08", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Para tornar persistentes parâmetros de kernel passados pelo GRUB 2, em qual arquivo e linha devem ser inseridos antes de regenerar a configuração?",
  options:["/etc/fstab, linha DEFAULT_ROOT","/etc/default/grub, linha GRUB_CMDLINE_LINUX","/boot/grub/grub.cfg, linha KERNEL_OPTS","/etc/grub.conf, linha BOOT_OPTS"], correct:1,
  explanation:"Os parâmetros devem ser adicionados à linha GRUB_CMDLINE_LINUX em /etc/default/grub, seguido da execução de grub-mkconfig -o /boot/grub/grub.cfg." },

{ id:"101.2-09", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Após o sistema operacional estar em execução, em qual arquivo é possível consultar os parâmetros de kernel usados para carregar a sessão atual?",
  options:["/proc/cmdline","/proc/kernelopts","/etc/kernel.conf","/boot/cmdline.txt"], correct:0,
  explanation:"/proc/cmdline expõe os parâmetros de kernel que foram usados no momento do boot da sessão atual." },

{ id:"101.2-10", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual é o propósito principal do initramfs (initial RAM filesystem) durante o boot?",
  options:["Armazenar logs permanentes do sistema","Fornecer um sistema de arquivos raiz temporário com módulos necessários para acessar o sistema de arquivos raiz real","Substituir o GRUB como bootloader","Configurar a rede antes do login"], correct:1,
  explanation:"O initramfs fornece um sistema de arquivos temporário em RAM contendo os módulos necessários para que o kernel acesse o sistema de arquivos raiz definitivo." },

{ id:"101.2-11", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Depois que o sistema de arquivos raiz fica disponível, o kernel monta os sistemas de arquivos definidos em /etc/fstab e então executa qual primeiro programa, responsável pelos scripts e daemons de inicialização?",
  options:["systemd-boot","init","grub","initramfs"], correct:1,
  explanation:"O kernel executa o programa init (que pode ser implementado por SysVinit, systemd ou Upstart), responsável por iniciar todos os scripts e daemons do sistema." },

{ id:"101.2-12", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Onde o kernel armazena as mensagens de inicialização e de tempo de execução, mesmo quando elas não são exibidas na tela?",
  options:["No arquivo /var/log/dmesg.log permanentemente","No buffer de anel do kernel (kernel ring buffer)","No initramfs","No /etc/systemd/journald.conf"], correct:1,
  explanation:"As mensagens do kernel, incluindo as de boot, residem no buffer de anel do kernel, exibido pelo comando dmesg; o buffer é perdido ao desligar ou com dmesg --clear." },

{ id:"101.2-13", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual comando, sem opções, exibe as mensagens atualmente armazenadas no buffer de anel do kernel?",
  options:["journalctl","dmesg","syslog","lastlog"], correct:1,
  explanation:"dmesg exibe diretamente o conteúdo do buffer de anel do kernel, incluindo mensagens de inicialização de hardware e drivers." },

{ id:"101.2-14", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Em sistemas baseados em systemd, quais opções do journalctl mostram as mensagens de inicialização?",
  options:["-b, --boot ou -k, --dmesg","-l, --log","-c, --console","-i, --init"], correct:0,
  explanation:"journalctl -b (ou --boot) e -k (ou --dmesg) exibem mensagens de boot; journalctl --list-boots lista todas as inicializações registradas." },

{ id:"101.2-15", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Como visualizar, com journalctl, as mensagens da inicialização imediatamente anterior à atual?",
  options:["journalctl -b -1","journalctl -b 1","journalctl --prev","journalctl -b last"], correct:0,
  explanation:"journalctl -b -1 (ou --boot=-1) exibe as mensagens da inicialização anterior; -b 0 mostra a inicialização atual e -b -2 a anterior à anterior." },

{ id:"101.2-16", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual opção do journalctl permite ler mensagens de log armazenadas em um diretório diferente de /var/log/journal/, por exemplo após montar um disco de outra máquina em /mnt/hd?",
  options:["-D ou --directory","-f ou --file","-p ou --path","-m ou --mount"], correct:0,
  explanation:"journalctl -D <diretório> (ou --directory=) permite ler arquivos de journal armazenados fora do local padrão, útil para inspecionar discos montados de outras máquinas." },

{ id:"101.2-17", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual gerenciador de inicialização teve foco em paralelizar o carregamento de serviços e foi usado pelo Ubuntu antes da adoção do systemd?",
  options:["SysVinit","Upstart","OpenRC","runit"], correct:1,
  explanation:"O Upstart, como o systemd, é um substituto para o init tradicional, focado em acelerar a inicialização paralelizando o carregamento de serviços; foi usado pelo Ubuntu até 2015." },

{ id:"101.2-18", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"O que diferencia tecnicamente o gerenciador de serviços SysVinit do systemd em relação à arquitetura?",
  options:["SysVinit usa cgroups e o systemd não","SysVinit é sequencial baseado em níveis de execução, enquanto o systemd é concorrente e baseado em dependências e ativação por sockets/D-Bus","Ambos são idênticos, apenas com nomes diferentes","O systemd não suporta compatibilidade com comandos SysV"], correct:1,
  explanation:"O systemd tem estrutura concorrente, com ativação de serviços via sockets e D-Bus, monitoramento via cgroups, e mantém camada de compatibilidade com comandos e níveis de execução do SysV." },

{ id:"101.2-19", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual parâmetro de kernel oculta a maioria das mensagens durante a inicialização?",
  options:["silent","quiet","mute","nomsg"], correct:1,
  explanation:"O parâmetro 'quiet' oculta a maioria das mensagens de boot exibidas no console durante a inicialização." },

{ id:"101.2-20", subtopic:"101.2", subtopicName:"Início (boot) do sistema",
  question:"Qual mensagem típica indica que o kernel não conseguiu localizar o dispositivo definido como sistema de arquivos raiz durante o boot?",
  options:["kernel panic: out of memory","ALERT! /dev/sdaX does not exist. Dropping to a shell!","systemd[1]: Failed to start Network Manager","GRUB: error: no such partition"], correct:1,
  explanation:"Essa mensagem ocorre quando o parâmetro root= aponta para um dispositivo que o kernel não encontra, geralmente caindo em um shell de emergência (initramfs)." },

// ===================== 101.3 — Alternar runlevels/boot targets, desligar e reiniciar (peso 3) =====================
{ id:"101.3-01", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual é o PID (número de identificação de processo) do gerenciador de serviços (init/systemd), o primeiro programa lançado pelo kernel durante o boot?",
  options:["0","1","100","init não tem PID"], correct:1,
  explanation:"O gerenciador de serviços é sempre o primeiro processo lançado pelo kernel, portanto seu PID é sempre 1." },

{ id:"101.3-02", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Em um sistema baseado em SysVinit, o que representa o nível de execução (runlevel) 1, S ou single?",
  options:["Modo multiusuário gráfico","Modo de usuário único, sem rede e recursos não essenciais","Reinicialização do sistema","Encerramento do sistema"], correct:1,
  explanation:"O runlevel 1 (ou S/single) é o modo de usuário único, usado para manutenção, sem rede e sem outros recursos não essenciais." },

{ id:"101.3-03", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Quais runlevels do SysVinit são reservados, respectivamente, para encerramento e reinicialização do sistema, sendo padronizados em todas as distribuições?",
  options:["0 e 6","1 e 5","2 e 4","3 e 6"], correct:0,
  explanation:"O runlevel 0 é encerramento (shutdown) e o runlevel 6 é reinicialização (reboot); junto com o 1, são os únicos com significado universal entre distribuições." },

{ id:"101.3-04", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual arquivo, lido pelo /sbin/init em sistemas SysVinit, define o nível de execução padrão e as ações associadas a cada runlevel?",
  options:["/etc/init.conf","/etc/inittab","/etc/sysconfig/init","/etc/rc.conf"], correct:1,
  explanation:"/etc/inittab define o runlevel padrão e as ações no formato id:runlevels:action:process, lido pelo programa /sbin/init." },

{ id:"101.3-05", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Após editar manualmente o arquivo /etc/inittab, qual comando deve ser executado para que o init recarregue a configuração sem reiniciar o sistema?",
  options:["init reload","telinit q","systemctl daemon-reload","initctl reload"], correct:1,
  explanation:"telinit q (ou Q) pede ao init que recarregue sua configuração a partir de /etc/inittab, evitando inconsistências." },

{ id:"101.3-06", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Em /etc/rc1.d/, um link simbólico chamado 'K90network' aponta para um script em /etc/init.d/. O que a letra K no início do nome indica?",
  options:["O script será iniciado (start) nesse runlevel","O script será encerrado (kill) ao entrar nesse runlevel","O script é obrigatório (kernel)","O script tem prioridade máxima"], correct:1,
  explanation:"A letra K no início do nome do link indica que o serviço será encerrado (kill) ao entrar no runlevel correspondente; a letra S indica que será iniciado (start)." },

{ id:"101.3-07", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando exibe o runlevel anterior e o runlevel atual do sistema, por exemplo retornando 'N 3'?",
  options:["runlevel","telinit -s","init -q","level"], correct:0,
  explanation:"O comando runlevel exibe dois valores: o runlevel anterior (ou 'N' se não houve mudança desde o boot) e o runlevel atual." },

{ id:"101.3-08", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando muda o sistema para o runlevel 1 (modo de usuário único) sem reiniciar a máquina?",
  options:["shutdown -h now","telinit 1","systemctl reboot","init 6"], correct:1,
  explanation:"telinit 1 (assim como telinit s ou telinit S) instrui o init a alternar para o runlevel 1 em um sistema já em execução." },

{ id:"101.3-09", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Em systemd, uma unidade do tipo 'target' tem qual finalidade?",
  options:["Representa um dispositivo de hardware identificado pelo kernel","Agrupa outras unidades, sendo gerenciada como uma unidade única","Define um ponto de montagem no sistema de arquivos","Representa um socket de rede ou de sistema de arquivos"], correct:1,
  explanation:"Uma unidade target agrupa diversas outras unidades (services, sockets, mounts etc.), funcionando como um ponto de sincronização equivalente a um runlevel do SysV." },

{ id:"101.3-10", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual unidade systemd é equivalente ao runlevel 3 do SysVinit (modo multiusuário, sem interface gráfica)?",
  options:["graphical.target","multi-user.target","rescue.target","emergency.target"], correct:1,
  explanation:"multi-user.target reúne todas as unidades exigidas para o ambiente multiusuário em modo texto, equivalente ao runlevel 3." },

{ id:"101.3-11", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando alterna manualmente, em tempo real, para o destino (target) multi-user em um sistema systemd?",
  options:["systemctl isolate multi-user.target","systemctl switch multi-user.target","systemctl set-default multi-user.target","systemctl start multi-user.target --now"], correct:0,
  explanation:"systemctl isolate <target> ativa exatamente as unidades necessárias para aquele target, parando as demais — similar à troca de runlevel no SysV." },

{ id:"101.3-12", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando define permanentemente multi-user.target como destino padrão de inicialização em um sistema systemd?",
  options:["systemctl isolate multi-user.target","systemctl enable multi-user.target","systemctl set-default multi-user.target","systemctl default multi-user.target"], correct:2,
  explanation:"systemctl set-default <target> redefine o link simbólico /etc/systemd/system/default.target, tornando a mudança persistente entre reinicializações." },

{ id:"101.3-13", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando systemd consulta qual é o destino padrão de inicialização configurado atualmente?",
  options:["systemctl get-default","systemctl show-default","systemctl status default","systemctl list-default"], correct:0,
  explanation:"systemctl get-default retorna o destino padrão atual, por exemplo graphical.target, lendo o link /etc/systemd/system/default.target." },

{ id:"101.3-14", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Em sistemas systemd, qual destino NUNCA deve ser configurado como destino padrão de inicialização, pois corresponde ao encerramento do sistema?",
  options:["rescue.target","shutdown.target","emergency.target","poweroff.target"], correct:1,
  explanation:"O shutdown.target corresponde ao runlevel 0 (encerramento); configurá-lo como padrão faria o sistema desligar repetidamente ao inicializar." },

{ id:"101.3-15", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando lista todas as unidades systemd do tipo 'service', mostrando se estão habilitadas para iniciar no boot?",
  options:["systemctl list-units --type=service","systemctl list-unit-files --type=service","systemctl status --all=service","systemctl show --type=service"], correct:1,
  explanation:"systemctl list-unit-files --type=service lista as unidades de serviço disponíveis e seu estado de habilitação (enabled/disabled) para o boot." },

{ id:"101.3-16", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Quais dois sinais o comando shutdown envia aos processos, em sequência, ao encerrar o sistema?",
  options:["SIGSTOP seguido de SIGCONT","SIGTERM seguido de SIGKILL","SIGHUP seguido de SIGINT","SIGKILL seguido de SIGTERM"], correct:1,
  explanation:"O shutdown envia primeiro SIGTERM (pedindo encerramento ordenado) e depois SIGKILL (forçando o término) a todos os processos antes de mudar o estado do sistema." },

{ id:"101.3-17", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando reinicia o sistema imediatamente, exibindo a mensagem 'Reiniciando em 1 minuto' para os usuários, usando o utilitário shutdown?",
  options:["shutdown -r +1 \"Reiniciando em 1 minuto\"","shutdown -h now \"Reiniciando em 1 minuto\"","reboot --message=\"Reiniciando em 1 minuto\"","shutdown -k 1 \"Reiniciando em 1 minuto\""], correct:0,
  explanation:"shutdown -r agenda uma reinicialização (em vez de desligamento); +1 indica 1 minuto de espera; a mensagem entre aspas é exibida a todos os usuários logados." },

{ id:"101.3-18", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Em sistemas baseados em systemd, qual comando desliga (poweroff) a máquina imediatamente?",
  options:["systemctl poweroff","systemctl stop system","systemctl halt --now","systemctl shutdown"], correct:0,
  explanation:"systemctl poweroff desliga o sistema; systemctl reboot reinicia; ambos requerem privilégios de root." },

{ id:"101.3-19", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual comando permite enviar uma mensagem de aviso diretamente para os terminais de todos os usuários conectados, sem desligar ou reiniciar o sistema?",
  options:["wall","notify-send","write all","broadcast"], correct:0,
  explanation:"O comando wall envia uma mensagem (texto ou conteúdo de um arquivo) para as sessões de terminal de todos os usuários logados no sistema." },

{ id:"101.3-20", subtopic:"101.3", subtopicName:"Alternar runlevels/boot targets, desligar e reiniciar o sistema",
  question:"Qual é o papel do daemon acpid em relação ao gerenciamento de energia do Linux?",
  options:["Substitui o systemd como gerenciador de serviços","É o principal gerenciador de eventos de energia (ex: fechar tampa do notebook, bateria fraca), permitindo ajustes finos de resposta","Gerencia exclusivamente discos rígidos SATA","É usado apenas em servidores sem fonte de energia redundante"], correct:1,
  explanation:"O acpid é o principal gerenciador de energia do Linux, respondendo a eventos ACPI como fechamento de tampa e níveis de bateria, com ajustes mais refinados que o systemd-logind." },

];
