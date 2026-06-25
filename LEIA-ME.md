# LPI-1 Trainer — Plataforma de Treino para o Exame 101 da LPIC-1

Plataforma de estudo estilo "dump" com **480 questões originais de múltipla escolha**, organizadas pelos 23 objetivos oficiais do Exame 101 (101.1 a 104.7), geradas a partir do material didático oficial da LPI. Roda 100% no navegador, sem instalar nada, sem servidor, sem internet.

---

## 1. Instalação (não tem segredo — é só abrir um arquivo)

Como é um site estático (HTML + CSS + JS puro), **não existe processo de instalação real**. Você tem 3 jeitos de usar, do mais simples ao mais "profissional":

### Opção A — Abrir direto (mais simples, funciona sempre)

1. Extraia a pasta `lpi-trainer` (se você recebeu um `.zip`, descompacte primeiro).
2. Dentro da pasta, dê duplo-clique no arquivo **`index.html`**.
3. Ele abre no seu navegador padrão (Chrome, Firefox, Edge) direto do disco. Pronto, já está funcionando.

> Funciona offline, em qualquer sistema (Linux, Windows, macOS) e em qualquer navegador moderno. Não precisa de Node, Python, Apache, nada.

### Opção B — Servir localmente (opcional, só se quiser acessar pelo celular na mesma rede)

Se quiser abrir pelo celular enquanto estuda no notebook, ou só preferir acessar via `http://` em vez de `file://`:

```bash
# Dentro da pasta lpi-trainer/
python3 -m http.server 8080
# Depois acesse no navegador: http://localhost:8080
# Ou, do celular na mesma rede Wi-Fi: http://IP_DO_SEU_PC:8080
```

Qualquer outra forma de servir arquivos estáticos funciona também (nginx, `npx serve`, extensão "Live Server" do VS Code etc.) — é só uma pasta de arquivos comuns.

### Opção C — Hospedar de verdade (se quiser acessar de qualquer lugar)

Como é só HTML/CSS/JS estático, você pode subir a pasta inteira em qualquer hospedagem gratuita de site estático: GitHub Pages, Netlify, Vercel, Cloudflare Pages, ou até mesmo dentro de uma subpasta do seu próprio servidor/VPS (já que você tem infraestrutura própria na JR Facilities, pode subir num diretório do Nginx/Apache de qualquer servidor que já gerencia). Basta copiar a pasta `lpi-trainer` inteira — não tem build, não tem `npm install`, não tem nada para compilar.

**Estrutura de arquivos** (caso precise saber o que é o quê):

```
lpi-trainer/
├── index.html              ← abra este arquivo
├── css/style.css            ← visual (tema terminal/NOC)
├── js/app.js                ← toda a lógica da plataforma
└── data/
    ├── meta.js                          ← pesos oficiais e nomes dos tópicos
    ├── exam101-topico101.js             ← 60 perguntas (101.1, 101.2, 101.3)
    ├── exam101-topico102.js             ← 120 perguntas (102.1 a 102.6)
    ├── exam101-topico103-parte1.js      ← 80 perguntas (103.1 a 103.4)
    ├── exam101-topico103-parte2.js      ← 80 perguntas (103.5 a 103.8)
    ├── exam101-topico104-parte1.js      ← 90 perguntas (104.1, 104.2, 104.3)
    └── exam101-topico104-parte2.js      ← 90 perguntas (104.5, 104.6, 104.7)
```

---

## 2. Como usar

Na tela inicial você tem 4 modos:

### ▸ Simulado Completo (o mais parecido com a prova real)
- 60 perguntas, cronômetro de **45 minutos** visível no topo.
- A quantidade de perguntas de cada subtópico segue **exatamente o peso oficial da LPI** (ex: 103.1 entra com 4 perguntas, 102.6 entra com só 1) — por isso a soma sempre dá 60.
- Você pode **navegar livremente** entre as perguntas (Anterior/Próxima), **trocar de resposta** quantas vezes quiser antes de finalizar, **marcar perguntas para revisão** (⚑) e usar a grade numerada para saltar direto para qualquer pergunta.
- O resultado (certo/errado de cada uma) só aparece **depois que você finaliza** a prova — exatamente como na prova de verdade.
- Se o tempo zerar, a prova é finalizada automaticamente.
- Ao final: nota, desempenho por tópico, e gabarito completo com explicação de cada questão.

### ▸ Treino por Tópico
- Marque um ou mais subtópicos (ex: só "103.5 — Processos") e escolha quantas perguntas quer praticar.
- **Sem cronômetro.** Ao responder, a resposta correta e a explicação aparecem **na hora**, não precisa esperar terminar.
- Ótimo para focar nos pontos fracos identificados nas Estatísticas.

### ▸ Revisar Meus Erros
- Refaz automaticamente só as perguntas que você errou (ou deixou em branco) nas sessões anteriores.
- Fica disponível assim que você tiver pelo menos um erro registrado na sessão atual (ou importado de um progresso salvo).

### ▸ Estatísticas por Tópico
- Mostra seu % de acerto em cada um dos 23 subtópicos, para saber exatamente onde focar o estudo antes da prova.

### Anti-decoreba
Toda vez que você inicia uma prova ou um treino, o sistema **sorteia aleatoriamente** quais perguntas entram (entre as 20 disponíveis no banco de cada subtópico) e **embaralha a ordem** das perguntas e das alternativas. Você nunca vai memorizar "a resposta é a letra C" — vai ter que saber o conteúdo de verdade.

---

## 3. Salvando seu progresso entre sessões

Esta plataforma **não usa armazenamento do navegador** (de propósito, por restrição do ambiente onde foi gerada) — então se você simplesmente fechar a aba, seu histórico de respostas se perde. Para não perder o progresso:

- Clique em **"↓ Exportar progresso"** na tela inicial. Isso baixa um arquivo `.json` com todo seu histórico de respostas e notas de prova.
- Na próxima vez que abrir a plataforma (mesmo em outro computador), clique em **"↑ Importar progresso"** e selecione esse arquivo. Tudo volta ao normal, incluindo as Estatísticas por Tópico e a lista de Revisão de Erros.

Recomendo exportar ao final de cada sessão de estudo, principalmente antes de fechar o navegador.

---

## 4. Expansão futura — Exame 102

O material que você enviou cobre **só o Exame 101** (tópicos 101 a 104). A LPIC-1 completa também exige o **Exame 102** (tópicos 105 a 110: Shell scripting, interfaces e desktops, administração, serviços essenciais de rede, segurança).

A estrutura de dados já está pronta para isso: quando você tiver o material do Exame 102, é só:
1. Gerar os arquivos `data/exam102-topicoXXX.js` no mesmo formato dos atuais.
2. Adicionar as tags `<script>` correspondentes no `index.html` (já tem um comentário marcando onde).
3. Atualizar `data/meta.js` com os tópicos/pesos do Exame 102 e marcar `comingSoon: false`.

Se quiser, é só me mandar o material do Exame 102 depois e eu faço essa parte 2 com o mesmo nível de detalhe.

---

## 5. Cobertura completa do banco de questões

| Tópico | Peso oficial | Subtópicos cobertos |
|---|---|---|
| **101** — Arquitetura de Sistema | 8 | 101.1, 101.2, 101.3 |
| **102** — Instalação do Linux e Pacotes | 12 | 102.1 a 102.6 |
| **103** — Comandos GNU e Unix | 26 | 103.1 a 103.8 |
| **104** — Dispositivos, FS e FHS | 14 | 104.1, 104.2, 104.3, 104.5, 104.6, 104.7 |
| **Total** | **60** | **23 objetivos — 480 perguntas no banco** |

Bons estudos — boa sorte na 101! 🐧
