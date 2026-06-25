// LPIC-1 Exame 101 — Tópico 104: Dispositivos, sistemas de arquivos Linux e padrão FHS (PARTE 1: 104.1-104.3)
// Peso oficial: 104.1=2, 104.2=2, 104.3=3 (subtotal=7 da parte 1; tópico completo=14)
const EXAM101_TOPICO104_PARTE1 = [

// ===================== 104.1 — Criar partições e sistemas de arquivos (peso 2) =====================
{ id:"104.1-01", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Quais são as duas principais maneiras de armazenar informações sobre partições em um disco?",
  options:["FAT e NTFS","MBR e GPT","ext4 e XFS","BIOS e UEFI"], correct:1,
  explanation:"MBR (Master Boot Record) e GPT (GUID Partition Table) são os dois principais esquemas de particionamento usados para armazenar a tabela de partições de um disco." },

{ id:"104.1-02", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Quais são duas limitações importantes do esquema de particionamento MBR?",
  options:["Não suporta discos SSD e exige UEFI","Incapacidade de endereçar discos com mais de 2TB e limite de apenas 4 partições primárias por disco","Não permite criar partições de troca e exige formatação NTFS","Limita o disco a 512MB no total"], correct:1,
  explanation:"O MBR não consegue endereçar discos maiores que 2TB e permite apenas 4 partições primárias por disco (sem usar partições estendidas/lógicas)." },

{ id:"104.1-03", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual utilitário interativo é o padrão do Linux para gerenciar partições em discos com esquema MBR?",
  options:["gdisk","parted","fdisk","cfdisk-gpt"], correct:2,
  explanation:"fdisk é o utilitário padrão e interativo para gerenciar tabelas de partição MBR no Linux." },

{ id:"104.1-04", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No fdisk, qual comando deve ser executado para de fato GRAVAR as alterações no disco, já que por padrão elas ficam apenas em memória?",
  options:["s (save)","w (write)","g (go)","c (commit)"], correct:1,
  explanation:"O comando w (write) grava efetivamente as alterações no disco; até esse momento, todas as modificações ficam apenas em memória, podendo ser descartadas com q (quit)." },

{ id:"104.1-05", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No fdisk, qual comando cria uma nova partição?",
  options:["c (create)","a (add)","n (new)","p (partition)"], correct:2,
  explanation:"O comando n (new) inicia a criação de uma nova partição, solicitando tipo, primeiro e último setor (ou tamanho)." },

{ id:"104.1-06", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Em um disco MBR usando fdisk, ao criar uma partição de 1GB, qual sintaxe pode ser usada no campo 'Last sector' para definir o tamanho diretamente, em vez do setor final exato?",
  options:["1GB","+1G","size=1G","1024M!"], correct:1,
  explanation:"No fdisk, ao definir o último setor, é possível especificar diretamente um tamanho com o prefixo + seguido da unidade (K, M, G, T, P), como +1G para 1 gigabyte." },

{ id:"104.1-07", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual comando do fdisk exibe quanto espaço NÃO ALOCADO ainda existe no disco?",
  options:["F","u","l","i"], correct:0,
  explanation:"O comando F (free) no fdisk exibe os blocos de espaço não alocado disponíveis no disco, úteis para planejar novas partições." },

{ id:"104.1-08", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Em um disco MBR com espaço não alocado fragmentado (não contíguo) em duas regiões separadas, o que ocorre ao tentar criar uma partição maior que cada região individual, mesmo que a SOMA das regiões seja suficiente?",
  options:["O fdisk combina automaticamente as regiões","A criação falha com 'Value out of range', pois a partição não pode ocupar espaço não contíguo","O fdisk cria duas partições separadas automaticamente","A partição é criada, mas fica corrompida"], correct:1,
  explanation:"Partições MBR (e a maioria dos esquemas tradicionais) exigem espaço CONTÍGUO; o fdisk não pode 'pular' sobre outra partição existente para aproveitar espaço livre fragmentado." },

{ id:"104.1-09", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Quais são, respectivamente, os códigos de tipo de partição (ID) usados pelo fdisk para uma partição Linux comum e para uma partição de troca (swap)?",
  options:["83 e 82","0x07 e 0x0C","8300 e 8200","01 e 05"], correct:0,
  explanation:"O código 83 identifica partições Linux comuns; o código 82 identifica partições de Linux swap (troca), em discos com esquema MBR." },

{ id:"104.1-10", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual utilitário é o equivalente do fdisk, mas voltado para gerenciar discos particionados com o esquema GPT?",
  options:["gdisk","mkpart","gptfdisk-legacy","sgpart"], correct:0,
  explanation:"gdisk tem interface e comandos muito semelhantes ao fdisk, mas é projetado especificamente para gerenciar tabelas de partição GPT." },

{ id:"104.1-11", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Diferente do MBR (limitado a 4 partições primárias), quantas entradas de partição uma tabela GPT padrão pode armazenar, segundo o material?",
  options:["8","16","64","128"], correct:3,
  explanation:"Uma tabela de partição GPT padrão suporta até 128 entradas de partição, eliminando a necessidade de partições primárias/estendidas como no MBR." },

{ id:"104.1-12", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No gdisk, qual comando reordena (classifica) as partições para eliminar lacunas na numeração após a exclusão de uma partição intermediária?",
  options:["s","r","o","n"], correct:0,
  explanation:"O comando s no gdisk reordena ('sort') as partições, renumerando-as sequencialmente sem lacunas após uma exclusão, por exemplo." },

{ id:"104.1-13", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Diferente de discos MBR, ao criar uma nova partição em um disco GPT usando todo o espaço não alocado disponível, o gdisk exige que esse espaço seja contíguo?",
  options:["Sim, exatamente como no MBR","Não — em discos GPT, o tamanho não é limitado ao maior bloco contíguo individual, podendo usar qualquer setor livre disponível","Sim, mas apenas se o disco tiver menos de 2TB","Não há criação de partições em discos GPT, apenas leitura"], correct:1,
  explanation:"Ao contrário do fdisk em discos MBR, o gdisk permite usar qualquer espaço livre disponível no disco GPT, sem a limitação de precisar ser um único bloco contíguo." },

{ id:"104.1-14", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual utilitário de particionamento usa uma sintaxe baseada em comandos como mklabel e mkpart, ao invés de um menu numerado como fdisk/gdisk?",
  options:["parted","cfdisk","sfdisk","disklabel"], correct:0,
  explanation:"parted utiliza comandos como mklabel (criar tabela de partição), mkpart (criar partição), print e rm, em um shell interativo próprio." },

{ id:"104.1-15", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No parted, qual comando cria uma nova tabela de partição GPT em um disco vazio?",
  options:["mklabel gpt","mkpart gpt","newtable gpt","mkfs gpt"], correct:0,
  explanation:"mklabel gpt cria uma nova tabela de partição do tipo GPT; mklabel msdos cria uma tabela MBR tradicional." },

{ id:"104.1-16", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No comando 'mkpart primary ext4 1m 100m' do parted, o que o valor '100m' representa exatamente?",
  options:["O tamanho total da partição (100 megabytes)","O ponto exato no disco onde a partição termina, ou seja, 100MB a partir do início do disco","A quantidade de memória RAM reservada","O número de inodes a serem criados"], correct:1,
  explanation:"No parted, START e END especificam pontos absolutos no disco, não o tamanho da partição; '100m' significa que a partição termina no ponto de 100 megabytes do disco, não necessariamente que tem 100MB de tamanho." },

{ id:"104.1-17", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"No parted, ao criar uma partição com 'mkpart primary ext4 1m 100m', o parted efetivamente FORMATA a partição com o sistema de arquivos ext4?",
  options:["Sim, formata imediatamente","Não — o parted apenas define um sinalizador informando o tipo de sistema de arquivos esperado; a formatação real exige mkfs separadamente","Apenas em discos GPT","Apenas se a opção --format for usada"], correct:1,
  explanation:"O parted NÃO cria o sistema de arquivos; apenas registra na tabela de partição qual tipo é esperado. É necessário usar mkfs (ou similar) separadamente para formatar de fato." },

{ id:"104.1-18", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual comando geral cria um sistema de arquivos em uma partição no Linux, variando conforme o tipo desejado (ex: mkfs.ext4, mkfs.xfs)?",
  options:["mkpart","mkfs","newfs","format"], correct:1,
  explanation:"mkfs (make filesystem) é o comando geral; ele possui variantes específicas para cada tipo de sistema de arquivos, como mkfs.ext4, mkfs.xfs, mkfs.fat e mkfs.btrfs." },

{ id:"104.1-19", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Os comandos mkfs.ext2, mkfs.ext3 e mkfs.ext4 são, na verdade, todos links simbólicos para qual utilitário comum?",
  options:["e2fsprogs","mke2fs","extfs-tools","fsutil"], correct:1,
  explanation:"mkfs.ext2, mkfs.ext3 e mkfs.ext4 são links simbólicos para mke2fs, que ajusta seu comportamento de acordo com o nome pelo qual foi chamado." },

{ id:"104.1-20", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual opção do mke2fs (ou mkfs.ext4) simula a criação do sistema de arquivos sem realmente fazer nenhuma alteração no disco, útil como modo de teste?",
  options:["-t","-n","-F","-q"], correct:1,
  explanation:"A opção -n simula ('dry-run') a criação do sistema de arquivos, mostrando o que seria feito, sem realizar de fato nenhuma alteração no disco." },

{ id:"104.1-21", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Para qual finalidade o pacote xfsprogs é necessário, e qual o comando básico para criar um sistema de arquivos XFS?",
  options:["xfsprogs gerencia volumes LVM; mkfs.xfs cria sistemas de arquivos ext4","xfsprogs fornece as ferramentas para gerenciar XFS; mkfs.xfs DEVICE cria o sistema de arquivos XFS","xfsprogs é usado apenas para reparar NTFS; xfs_repair cria o sistema de arquivos","xfsprogs substitui o fdisk; gdisk cria sistemas de arquivos XFS"], correct:1,
  explanation:"O pacote xfsprogs contém as ferramentas de gerenciamento XFS, incluindo mkfs.xfs, usado com a sintaxe mkfs.xfs DEVICE para criar um novo sistema de arquivos XFS." },

{ id:"104.1-22", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Quais são, respectivamente, os utilitários usados para criar sistemas de arquivos VFAT e exFAT?",
  options:["mkfs.vfat (ou mkfs.fat) e mkfs.exfat","mkfat e mkexfat","fat-create e exfat-create","mkfs.fat32 e mkfs.fat64"], correct:0,
  explanation:"mkfs.fat (com alias mkfs.vfat) cria sistemas de arquivos FAT/VFAT; mkfs.exfat (link para mkexfatfs) cria sistemas de arquivos exFAT." },

{ id:"104.1-23", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual das limitações abaixo é específica do FAT32, resolvida pelo exFAT?",
  options:["Tamanho máximo de arquivo de 4GB","Incapacidade de armazenar nomes longos de arquivo","Falta de suporte a permissões POSIX","Necessidade obrigatória de journaling"], correct:0,
  explanation:"O FAT32 limita o tamanho máximo de um único arquivo a 4GB; o exFAT eleva esse limite para até 16 exabytes, sendo ideal para arquivos grandes em mídias removíveis." },

{ id:"104.1-24", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"O Btrfs é descrito no material como um sistema de arquivos do tipo 'copy-on-write' (cópia em gravação). O que isso significa na prática?",
  options:["Os dados são sempre duplicados em dois discos diferentes","Novos dados são gravados em um novo local; os metadados só são atualizados para apontar para os novos dados depois que a gravação é confirmada, e só então os dados antigos são liberados","Cada arquivo é copiado automaticamente para a nuvem","O sistema de arquivos copia todos os arquivos a cada hora"], correct:1,
  explanation:"Em copy-on-write, novos dados são gravados em um local livre, e somente após a confirmação da gravação os metadados passam a apontar para eles, liberando os dados antigos — reduzindo o risco de corrupção em caso de falha." },

{ id:"104.1-25", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"O comando 'mkfs.btrfs -d single -m single /dev/sdb /dev/sdc' demonstra qual recurso peculiar do Btrfs?",
  options:["Criptografia automática de dois discos","A capacidade de um único sistema de arquivos Btrfs se estender por múltiplos dispositivos físicos, similar a um RAID/LVM","Compressão obrigatória de todos os arquivos","Conversão automática de ext4 para Btrfs"], correct:1,
  explanation:"O Btrfs permite que um único sistema de arquivos abranja vários dispositivos físicos simultaneamente, com opções de distribuição de dados/metadados como single, raid0, raid1 etc." },

{ id:"104.1-26", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"O que é um subvolume no Btrfs, e qual a diferença fundamental em relação a uma partição tradicional?",
  options:["É idêntico a uma partição, apenas com nome diferente","É como um diretório que pode ser tratado como sistema de arquivos independente, mas compartilha dinamicamente o espaço livre do sistema de arquivos raiz (não tem espaço fixo alocado)","É um arquivo de configuração do Btrfs","É exclusivo para sistemas de arquivos somente leitura"], correct:1,
  explanation:"Diferente de uma partição (que aloca espaço fixo), um subvolume Btrfs compartilha dinamicamente o espaço livre do sistema de arquivos raiz, crescendo conforme necessário, sem espaço pré-alocado." },

{ id:"104.1-27", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual comando cria um novo subvolume Btrfs chamado 'BKP' dentro de um sistema de arquivos montado em /mnt/disk?",
  options:["mkfs.btrfs subvolume /mnt/disk/BKP","btrfs subvolume create /mnt/disk/BKP","mkdir --btrfs-subvol /mnt/disk/BKP","parted subvolume new /mnt/disk/BKP"], correct:1,
  explanation:"btrfs subvolume create CAMINHO cria um novo subvolume no caminho especificado dentro de um sistema de arquivos Btrfs já montado." },

{ id:"104.1-28", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Quais recursos do Btrfs são mencionados como vantajosos em ambientes modernos com grandes volumes de armazenamento?",
  options:["Apenas compatibilidade com Windows","Suporte a múltiplos dispositivos, compressão transparente, instantâneos (snapshots) e desfragmentação online, entre outros","Exclusivamente velocidade de boot","Apenas redução do tamanho dos inodes"], correct:1,
  explanation:"O Btrfs oferece recursos como suporte a múltiplos dispositivos (RAID-like), compressão transparente, otimizações para SSD, snapshots, desfragmentação online e suporte a subvolumes com cotas." },

{ id:"104.1-29", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual opção do mke2fs (ou mkfs.ext4) define o tamanho dos blocos de dados do sistema de arquivos, podendo ser 1024, 2048 ou 4096 bytes?",
  options:["-b SIZE","-s SIZE","-B SIZE","-block SIZE"], correct:0,
  explanation:"A opção -b SIZE define o tamanho dos blocos de dados (em bytes) no sistema de arquivos ext2/3/4 sendo criado." },

{ id:"104.1-30", subtopic:"104.1", subtopicName:"Criar partições e sistemas de arquivos",
  question:"Qual opção do mkfs.xfs habilita ou desabilita o uso de verificações CRC32c para checar a integridade de metadados no disco?",
  options:["-m crc=VALUE","-c CRC=VALUE","-x crc-check","-i crc"], correct:0,
  explanation:"A opção -m crc=VALUE (1 para habilitar, 0 para desabilitar) controla o uso de verificações CRC32c de integridade de metadados em sistemas de arquivos XFS, habilitada por padrão." },

// ===================== 104.2 — Manutenção da integridade de sistemas de arquivos (peso 2) =====================
{ id:"104.2-01", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual comando exibe quanto espaço em disco está sendo usado por arquivos e diretórios, sendo recursivo por natureza?",
  options:["df","du","free","fdisk -l"], correct:1,
  explanation:"du (disk usage) mostra recursivamente o espaço usado por arquivos e diretórios; df mostra o espaço usado/disponível em nível de sistema de arquivos." },

{ id:"104.2-02", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do du exibe o tamanho de TODOS os arquivos individualmente, e não apenas o total de cada diretório?",
  options:["-h","-a","-c","-S"], correct:1,
  explanation:"du -a (all) exibe o tamanho de cada arquivo individual, além dos diretórios; sem essa opção, du mostra apenas totais por diretório." },

{ id:"104.2-03", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do du exclui o tamanho dos SUBDIRETÓRIOS do total exibido para o diretório atual, mostrando apenas o espaço ocupado pelos arquivos diretamente nele?",
  options:["-s","-S","-a","-h"], correct:1,
  explanation:"du -S (maiúsculo) separa o tamanho do diretório atual do tamanho de seus subdiretórios; -s (minúsculo) é diferente, exibindo apenas um total resumido (summary)." },

{ id:"104.2-04", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do du limita a profundidade da saída a N níveis de subdiretórios?",
  options:["-d N","-L N","-m N","-depth N"], correct:0,
  explanation:"du -d N (--max-depth=N) limita a saída a N níveis de profundidade; mesmo arquivos em níveis mais profundos continuam sendo contabilizados nos totais, apenas não exibidos individualmente." },

{ id:"104.2-05", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do du permite excluir arquivos correspondentes a um padrão da contagem total, como '--exclude=\"*.bin\"'?",
  options:["--ignore=PATTERN","--exclude=PATTERN","--skip=PATTERN","--filter=PATTERN"], correct:1,
  explanation:"du --exclude=\"PADRAO\" exclui da contagem (e do total) qualquer arquivo cujo nome corresponda ao padrão fornecido." },

{ id:"104.2-06", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual comando exibe o espaço total, usado e disponível de cada SISTEMA DE ARQUIVOS montado, ao invés do uso por arquivo individual?",
  options:["du","df","fsck","lsblk"], correct:1,
  explanation:"df (disk free) exibe o espaço total, usado e disponível por sistema de arquivos montado, junto com a porcentagem de uso e o ponto de montagem." },

{ id:"104.2-07", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do df exibe a informação de inodes (total, usados, disponíveis) em vez de blocos de espaço?",
  options:["-i","-n","-I","-N"], correct:0,
  explanation:"df -i exibe a contagem de inodes (Inodes, IUsed, IFree, IUse%) em vez das informações de espaço em blocos." },

{ id:"104.2-08", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do df exibe também o TIPO de cada sistema de arquivos montado, junto com as demais informações?",
  options:["-T","-t","-F","-y"], correct:0,
  explanation:"df -T (--print-type) adiciona uma coluna 'Type' mostrando o tipo de cada sistema de arquivos (ext4, tmpfs, fuseblk etc.)." },

{ id:"104.2-09", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Como diferenciar, no df, entre filtrar para EXIBIR apenas um tipo específico de sistema de arquivos e EXCLUIR um tipo específico?",
  options:["Ambos usam -t, sem diferença","-t TYPE exibe apenas aquele tipo; -x TYPE exclui aquele tipo da saída","-t exclui, -x inclui (invertido)","Não é possível filtrar por tipo no df"], correct:1,
  explanation:"df -t TYPE mostra apenas sistemas de arquivos daquele tipo; df -x TYPE exclui sistemas de arquivos daquele tipo da exibição." },

{ id:"104.2-10", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual utilitário do Linux verifica (e tenta corrigir) erros em um sistema de arquivos, agindo como um despachante que chama a ferramenta apropriada conforme o tipo de sistema de arquivos?",
  options:["mke2fs","tune2fs","fsck","du"], correct:2,
  explanation:"fsck (filesystem check) é o utilitário genérico que detecta o tipo de sistema de arquivos e chama o verificador apropriado (como e2fsck para ext2/3/4)." },

{ id:"104.2-11", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Por que NUNCA se deve executar fsck (ou utilitários relacionados) em um sistema de arquivos atualmente MONTADO?",
  options:["Porque é apenas uma boa prática estética, sem riscos reais","Porque pode causar perda de dados, já que o sistema de arquivos pode estar sendo modificado simultaneamente pelo kernel","Porque fsck exige que o disco esteja desligado fisicamente","Porque fsck só funciona em sistemas de arquivos read-only"], correct:1,
  explanation:"Executar fsck em um sistema de arquivos montado é extremamente perigoso, pois alterações simultâneas feitas pelo kernel podem entrar em conflito com a verificação/reparo, resultando em perda de dados." },

{ id:"104.2-12", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do fsck verifica TODOS os sistemas de arquivos listados em /etc/fstab de uma só vez?",
  options:["-A","-a","-all","-F"], correct:0,
  explanation:"fsck -A verifica todos os sistemas de arquivos listados em /etc/fstab que estejam marcados para verificação." },

{ id:"104.2-13", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual é o utilitário específico (e seus aliases fsck.ext2/3/4) usado para verificar e reparar sistemas de arquivos da família ext?",
  options:["xfs_repair","e2fsck","tune2fs","mke2fs"], correct:1,
  explanation:"e2fsck (também acessível via fsck.ext2, fsck.ext3 e fsck.ext4, que são links para ele) é o utilitário de verificação e reparo específico para sistemas de arquivos ext2/3/4." },

{ id:"104.2-14", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do e2fsck tenta corrigir AUTOMATICAMENTE a maioria dos erros encontrados, executando em modo não interativo (mas ainda pausando para erros que exigem decisão manual)?",
  options:["-y","-p","-n","-f"], correct:1,
  explanation:"e2fsck -p tenta corrigir automaticamente a maioria dos problemas; caso encontre um erro que exija decisão do administrador, ele descreve o problema e sai (diferente de -y, que sempre responde 'sim' a tudo)." },

{ id:"104.2-15", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do e2fsck força a verificação de um sistema de arquivos mesmo que ele esteja marcado como 'limpo' (clean)?",
  options:["-f","-c","-F","-force"], correct:0,
  explanation:"e2fsck -f força a execução da verificação mesmo quando o sistema de arquivos foi corretamente desmontado e está marcado como limpo." },

{ id:"104.2-16", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual utilitário permite ajustar parâmetros de um sistema de arquivos ext2/3/4 já existente, como rótulo, UUID e contagem máxima de montagens?",
  options:["e2fsck","tune2fs","mke2fs","resize2fs"], correct:1,
  explanation:"tune2fs ajusta ('tune') parâmetros de sistemas de arquivos ext já criados, como o rótulo (-L), UUID (-U) e a contagem máxima de montagens (-c)." },

{ id:"104.2-17", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do tune2fs adiciona um diário (journal) a um sistema de arquivos ext2, efetivamente convertendo-o em ext3?",
  options:["-J","-j","-d","-conv"], correct:1,
  explanation:"tune2fs -j /dev/sdXN adiciona um journal ao sistema de arquivos ext2, transformando-o em ext3 (lembrando de também atualizar o tipo no momento da montagem)." },

{ id:"104.2-18", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual valor da opção '-e BEHAVIOUR' do tune2fs faz com que o kernel cause um kernel panic ao encontrar um erro no sistema de arquivos?",
  options:["continue","remount-ro","panic","halt"], correct:2,
  explanation:"O valor 'panic' faz o kernel entrar em pânico ao detectar um erro no sistema de arquivos; 'continue' (padrão) segue normalmente e 'remount-ro' remonta como somente leitura." },

{ id:"104.2-19", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual é o equivalente do fsck para sistemas de arquivos XFS, usado para verificar e reparar danos?",
  options:["xfs_db","xfs_repair","xfs_fsr","mkfs.xfs"], correct:1,
  explanation:"xfs_repair é o utilitário de verificação e reparo equivalente ao fsck/e2fsck, mas específico para sistemas de arquivos XFS." },

{ id:"104.2-20", subtopic:"104.2", subtopicName:"Manutenção da integridade de sistemas de arquivos",
  question:"Qual opção do xfs_repair verifica e RELATA erros, sem realmente corrigir nada no sistema de arquivos ('no modify')?",
  options:["-n","-r","-c","-t"], correct:0,
  explanation:"xfs_repair -n (no modify) executa a verificação e relata problemas encontrados, mas não realiza nenhuma alteração real no sistema de arquivos." },

// ===================== 104.3 — Controle da montagem e desmontagem dos sistemas de arquivos (peso 3) =====================
{ id:"104.3-01", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Qual é a sintaxe geral do comando mount para montar manualmente um sistema de arquivos?",
  options:["mount DEVICE -t TYPE MOUNTPOINT","mount -t TYPE DEVICE MOUNTPOINT","mount MOUNTPOINT -t TYPE DEVICE","mount --device DEVICE --point MOUNTPOINT"], correct:1,
  explanation:"A sintaxe geral é mount -t TYPE DEVICE MOUNTPOINT, onde TYPE é o sistema de arquivos, DEVICE é a partição e MOUNTPOINT é o diretório onde ela será anexada." },

{ id:"104.3-02", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"O que ocorre com os arquivos previamente existentes em um diretório usado como ponto de montagem, quando outro sistema de arquivos é montado nele?",
  options:["São apagados permanentemente","Ficam temporariamente inacessíveis por nome enquanto o sistema de arquivos estiver montado naquele ponto","São movidos automaticamente para /lost+found","São criptografados automaticamente"], correct:1,
  explanation:"Os arquivos do diretório original não são apagados, mas ficam ocultos/inacessíveis enquanto outro sistema de arquivos estiver montado sobre aquele ponto; eles reaparecem após a desmontagem." },

{ id:"104.3-03", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Qual comando desmonta um sistema de arquivos, podendo ser referenciado pelo nome do dispositivo OU pelo ponto de montagem?",
  options:["unmount","umount","detach","eject"], correct:1,
  explanation:"umount (sem o 'n' antes do 'm') desmonta um sistema de arquivos; pode-se especificar tanto o dispositivo (ex: /dev/sdb1) quanto o ponto de montagem (ex: /mnt/flash)." },

{ id:"104.3-04", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Ao tentar desmontar um sistema de arquivos e receber o erro 'target is busy', qual comando ajuda a identificar quais processos estão acessando arquivos abertos naquele sistema de arquivos?",
  options:["ps aux","lsof DEVICE","top -d","netstat DEVICE"], correct:1,
  explanation:"lsof DEVICE (ou lsof +D MOUNTPOINT) lista os processos que têm arquivos abertos dentro do sistema de arquivos, permitindo identificar e encerrar o que está impedindo a desmontagem." },

{ id:"104.3-05", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Qual diretório tradicional era usado para pontos de montagem manuais (como /mnt/cdrom), e qual o substituiu como ponto padrão para mídias removíveis automontadas pelo desktop?",
  options:["/dev foi substituído por /media","/mnt era tradicional; /media é o padrão atual para mídia removível automontada","/media foi substituído por /mnt","/run substituiu ambos"], correct:1,
  explanation:"Tradicionalmente /mnt era usado para montagens manuais; hoje, /media é o ponto padrão para mídias removíveis montadas automaticamente pelo ambiente desktop (geralmente em /media/USUARIO/RÓTULO)." },

{ id:"104.3-06", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Quantos campos compõem cada linha do arquivo /etc/fstab, e qual é a ordem correta?",
  options:["4 campos: DEVICE TYPE OPTIONS MOUNTPOINT","6 campos: FILESYSTEM MOUNTPOINT TYPE OPTIONS DUMP PASS","5 campos: FILESYSTEM TYPE OPTIONS DUMP MOUNTPOINT","6 campos: MOUNTPOINT FILESYSTEM DUMP PASS TYPE OPTIONS"], correct:1,
  explanation:"Cada linha de /etc/fstab segue a ordem: FILESYSTEM (dispositivo/UUID/label), MOUNTPOINT, TYPE, OPTIONS, DUMP e PASS." },

{ id:"104.3-07", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Em /etc/fstab, qual opção de montagem impede que mount -a monte automaticamente aquele sistema de arquivos durante o boot?",
  options:["nouser","noauto","noexec","nodev"], correct:1,
  explanation:"noauto impede que o sistema de arquivos seja montado automaticamente por mount -a (incluindo no boot), exigindo montagem manual posterior." },

{ id:"104.3-08", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Em /etc/fstab, qual opção de montagem permite que um usuário comum (não-root) monte aquele sistema de arquivos manualmente?",
  options:["nouser","user","exec","sync"], correct:1,
  explanation:"A opção user (em oposição a nouser) permite que qualquer usuário comum monte aquele sistema de arquivos, sem exigir privilégios de root." },

{ id:"104.3-09", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Em /etc/fstab, qual opção de montagem desativa a atualização do timestamp de ÚLTIMO ACESSO a cada leitura de arquivo, melhorando a performance de E/S?",
  options:["noatime","noexec","nodev","async"], correct:0,
  explanation:"noatime desativa a atualização do horário de último acesso (atime) a cada leitura de arquivo, reduzindo a sobrecarga de E/S no disco." },

{ id:"104.3-10", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Quais opções a palavra-chave 'defaults' em /etc/fstab efetivamente engloba?",
  options:["Apenas rw e exec","rw, suid, dev, exec, auto, nouser e async","ro, nosuid, noexec e sync somente","user, group e owner combinados"], correct:1,
  explanation:"'defaults' é um atalho que engloba as opções: rw (leitura/escrita), suid, dev, exec, auto, nouser e async." },

{ id:"104.3-11", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Como remontar (sem desmontar e montar manualmente de novo) uma partição já montada em /mnt/data como somente leitura, usando uma única opção de mount?",
  options:["mount -o remount,ro /mnt/data","mount --readonly /mnt/data","mount -ro --force /mnt/data","umount /mnt/data && mount -ro"], correct:0,
  explanation:"mount -o remount,ro PONTO_DE_MONTAGEM remonta o sistema de arquivos já montado, aplicando a nova opção (ro, neste caso), sem precisar especificar o dispositivo ou tipo novamente." },

{ id:"104.3-12", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Qual comando consulta o rótulo (LABEL) e o UUID associados a um sistema de arquivos em um dispositivo específico, como /dev/sda1?",
  options:["mount -i /dev/sda1","lsblk -f /dev/sda1","fsck -l /dev/sda1","du -U /dev/sda1"], correct:1,
  explanation:"lsblk -f DEVICE exibe colunas como FSTYPE, LABEL e UUID associadas ao sistema de arquivos naquele dispositivo." },

{ id:"104.3-13", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Em /etc/fstab, como identificar um dispositivo pelo seu UUID, em vez do nome de dispositivo tradicional (ex: /dev/sda1)?",
  options:["DEVID=valor","UUID=valor","ID=valor","#UUID-valor"], correct:1,
  explanation:"UUID=valor no campo FILESYSTEM de /etc/fstab identifica o dispositivo pelo seu identificador único, evitando problemas se a letra/numeração do dispositivo mudar entre boots." },

{ id:"104.3-14", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Por que pode ser preferível usar UUID ou LABEL em vez do nome do dispositivo (ex: /dev/sdb1) em /etc/fstab?",
  options:["Porque UUIDs são mais curtos de digitar","Porque o nome do dispositivo pode mudar dependendo da ordem de detecção/conexão (ex: de /dev/sdb1 para /dev/sdc1), enquanto UUID/LABEL permanecem fixos","Porque /etc/fstab não aceita nomes de dispositivo","Porque UUIDs são exigidos pelo systemd"], correct:1,
  explanation:"O nome de dispositivo (/dev/sdX) pode variar dependendo da ordem em que os discos são detectados ou conectados; UUID e LABEL são atribuídos no momento da criação do sistema de arquivos e não mudam." },

{ id:"104.3-15", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"No systemd, qual extensão de arquivo é usada para definir uma 'unidade de montagem', responsável por montar um sistema de arquivos de forma gerenciada pelo systemd?",
  options:[".fstab",".mount",".unit",".disk"], correct:1,
  explanation:"Unidades de montagem do systemd usam a extensão .mount, contendo seções [Unit], [Mount] e [Install], e devem ser colocadas em /etc/systemd/system/." },

{ id:"104.3-16", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Qual regra de nomenclatura uma unidade de montagem systemd (.mount) deve seguir para funcionar corretamente?",
  options:["O nome do arquivo pode ser qualquer um, à escolha do administrador","O nome do arquivo deve corresponder ao caminho do ponto de montagem, com barras substituídas por hifens (ex: /mnt/external → mnt-external.mount)","O nome deve sempre ser 'default.mount'","O nome deve ser idêntico ao do dispositivo de origem"], correct:1,
  explanation:"O nome do arquivo de unidade .mount deve corresponder exatamente ao caminho de montagem (com / substituído por -), por exemplo: o ponto /mnt/external exige o arquivo mnt-external.mount." },

{ id:"104.3-17", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Depois de criar ou editar uma unidade .mount do systemd, qual comando deve ser executado antes de iniciá-la, para que o systemd reconheça a nova configuração?",
  options:["systemctl daemon-reload","systemctl mount-reload","mount --reload-systemd","systemctl refresh"], correct:0,
  explanation:"systemctl daemon-reload recarrega as definições de unidades do systemd a partir do disco, sendo necessário após criar ou modificar arquivos de unidade como .mount." },

{ id:"104.3-18", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Para que uma unidade de montagem do systemd seja ativada AUTOMATICAMENTE em toda futura inicialização (e não apenas na sessão atual), qual comando deve ser usado em vez de 'systemctl start'?",
  options:["systemctl enable NOME.mount","systemctl persist NOME.mount","systemctl boot NOME.mount","systemctl autostart NOME.mount"], correct:0,
  explanation:"systemctl enable NOME.mount habilita a unidade para ser ativada automaticamente em toda inicialização futura; start apenas a ativa na sessão atual." },

{ id:"104.3-19", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"No systemd, qual tipo de unidade complementar a uma unidade .mount permite que o sistema de arquivos seja montado automaticamente apenas quando o ponto de montagem for ACESSADO (montagem sob demanda)?",
  options:[".automount",".trigger",".lazy",".ondemand"], correct:0,
  explanation:"Uma unidade .automount, com seção [Automount] e o mesmo nome base que a unidade .mount correspondente, permite a montagem automática sob demanda, apenas quando o diretório é acessado." },

{ id:"104.3-20", subtopic:"104.3", subtopicName:"Controle da montagem e desmontagem dos sistemas de arquivos",
  question:"Na unidade .mount do systemd, no campo 'What=', como o dispositivo de origem deve ser referenciado, conforme o material recomenda (usando UUID)?",
  options:["What=/dev/sdb1 diretamente","What=/dev/disk/by-uuid/UUID_DO_VOLUME","What=UUID:valor","What=label://NOME"], correct:1,
  explanation:"O campo What= em uma unidade .mount deve referenciar o volume pelo caminho /dev/disk/by-uuid/UUID_DO_VOLUME, garantindo que o dispositivo correto seja identificado mesmo que o nome /dev/sdX mude." },

];
