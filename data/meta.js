// LPIC-1 Trainer — Metadados de tópicos, pesos oficiais e registro de exames
// Pesos oficiais LPI v5.0 — Exame 101 (101-500): soma = 60, mapeando 1:1 para as 60 perguntas da prova.

const TOPIC_META = {
  "101": {
    name: "Arquitetura de Sistema",
    color: "#4dd9a8",
    subtopics: {
      "101.1": { name: "Identificar e editar configurações de hardware", weight: 2 },
      "101.2": { name: "Início (boot) do sistema", weight: 3 },
      "101.3": { name: "Alternar runlevels/boot targets, desligar e reiniciar o sistema", weight: 3 },
    }
  },
  "102": {
    name: "Instalação do Linux e Administração de Pacotes",
    color: "#6ea8fe",
    subtopics: {
      "102.1": { name: "Dimensionar partições de disco", weight: 2 },
      "102.2": { name: "Instalar o gerenciador de inicialização", weight: 2 },
      "102.3": { name: "Controle de bibliotecas compartilhadas", weight: 1 },
      "102.4": { name: "Utilização do sistema de pacotes Debian", weight: 3 },
      "102.5": { name: "Utilização do sistema de pacotes RPM e YUM", weight: 3 },
      "102.6": { name: "Linux virtualizado", weight: 1 },
    }
  },
  "103": {
    name: "Comandos GNU e Unix",
    color: "#ffb454",
    subtopics: {
      "103.1": { name: "Trabalhar na linha de comando", weight: 4 },
      "103.2": { name: "Processar fluxos de texto usando filtros", weight: 2 },
      "103.3": { name: "Gerenciamento básico de arquivos", weight: 4 },
      "103.4": { name: "Fluxos, pipes e redirecionamentos de saída", weight: 4 },
      "103.5": { name: "Criar, monitorar e finalizar processos", weight: 4 },
      "103.6": { name: "Modificar a prioridade de execução de um processo", weight: 2 },
      "103.7": { name: "Procurar em arquivos de texto usando expressões regulares", weight: 3 },
      "103.8": { name: "Edição básica de arquivos com o vi", weight: 3 },
    }
  },
  "104": {
    name: "Dispositivos, Sistemas de Arquivos Linux e Padrão FHS",
    color: "#ff8fb3",
    subtopics: {
      "104.1": { name: "Criar partições e sistemas de arquivos", weight: 2 },
      "104.2": { name: "Manutenção da integridade de sistemas de arquivos", weight: 2 },
      "104.3": { name: "Controle da montagem e desmontagem dos sistemas de arquivos", weight: 3 },
      "104.5": { name: "Controlar permissões e propriedades de arquivos", weight: 3 },
      "104.6": { name: "Criar e alterar links simbólicos e hardlinks", weight: 2 },
      "104.7": { name: "Encontrar arquivos de sistema e conhecer sua localização correta", weight: 2 },
    }
  }
};

// Registro de exames disponíveis. Preparado para expansão: quando o material do
// Exame 102 (tópicos 105-110) for adicionado, basta criar os arquivos de dados
// correspondentes (data/exam102-topicoXXX.js), atualizar TOPIC_META acima com os
// novos tópicos e marcar comingSoon:false abaixo.
const EXAM_REGISTRY = {
  exam101: {
    code: "101-500",
    name: "LPIC-1 Exame 101",
    topics: ["101", "102", "103", "104"],
    questionsPerExam: 60,
    timeMinutes: 45,
    comingSoon: false,
  },
  exam102: {
    code: "102-500",
    name: "LPIC-1 Exame 102",
    topics: ["105", "106", "107", "108", "109", "110"],
    questionsPerExam: 60,
    timeMinutes: 90,
    comingSoon: true,
  }
};

// Função utilitária: retorna todos os subtópicos (com tópico pai) de um exame, em ordem.
function getSubtopicsForExam(examCode) {
  const exam = EXAM_REGISTRY[examCode];
  if (!exam) return [];
  const result = [];
  exam.topics.forEach(topicCode => {
    const topic = TOPIC_META[topicCode];
    if (!topic) return;
    Object.keys(topic.subtopics).forEach(subCode => {
      result.push({
        topicCode,
        topicName: topic.name,
        topicColor: topic.color,
        subCode,
        subName: topic.subtopics[subCode].name,
        weight: topic.subtopics[subCode].weight,
      });
    });
  });
  return result;
}
