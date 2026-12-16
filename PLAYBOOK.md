# Playbook · Mostre em vídeo, da pasta vazia ao kit funcionando

Para quem quer montar o próprio kit "mostre em vídeo + pedido com limite", ou adaptar para a equipe.

## 1. Árvore de pastas

```
mostre-em-video/
├── kit/
│   ├── index.html            # montador no navegador
│   ├── montador.js           # montarPedido() — navegador e Node
│   ├── teste.js              # testes (node kit/teste.js)
│   ├── pedido-video.txt      # pedido para mandar junto com o vídeo
│   ├── pedido-com-limite.txt # exemplo das 3 partes
│   └── roteiro-gravacao.md   # checklist de gravação
└── guia/                     # página para leigos (PT, en/, es/)
```

## 2. Passos

1. **Crie a pasta e o Git:** `mkdir mostre-em-video && cd mostre-em-video && git init`.
2. **Escreva o pedido do vídeo** (`kit/pedido-video.txt`). Regra de ouro: a IA diz primeiro o que viu e ouviu, com o
   segundo, e o que não conseguiu ver; só depois propõe causa. Proíba mudar sistema sem o seu sim.
3. **Escreva o roteiro de gravação** (`kit/roteiro-gravacao.md`): antes (fechar o que não importa, esconder dados, ligar
   o som), durante (falar o que tenta fazer, "foi aqui", repetir se sumir rápido), ao mandar.
4. **Escreva o montador** (`kit/montador.js`): recebe `{pronto, naoMexer, parar, video}` e devolve
   `{ok, faltando, avisos, texto}`. Sem uma das três partes, não monta. Parte 3 sem palavra de parada → aviso.
5. **Teste:** `node kit/teste.js` deve dizer `6 casos passaram`.
6. **Página do montador** (`kit/index.html`): três campos, botão Montar e botão Copiar; carrega `montador.js`.
7. **Abra local:** `python3 -m http.server 8092 --bind 127.0.0.1` e teste em `http://127.0.0.1:8092/kit/`.

## 3. Prompt para o Claude Code ou o Codex montar com você

```text
Quero montar um kit com três peças, numa pasta nova chamada mostre-em-video:
1. kit/pedido-video.txt: um pedido para mandar junto com um vídeo de tela. A IA deve dizer primeiro o que viu e ouviu,
   com o segundo de cada coisa, e o que não conseguiu ver; só depois as causas prováveis. Não mudar nada sem o meu sim.
2. kit/roteiro-gravacao.md: checklist para gravar 30 a 90 segundos do problema sem expor dados pessoais.
3. kit/montador.js + kit/index.html: um montador do pedido com limite (o que eu quero pronto, onde não mexer, quando
   parar). Sem uma das três partes, não monta. Escreva kit/teste.js com testes em Node e rode.
Mostre o plano e espere o meu sim antes de criar arquivos.
```

## 4. Diagrama

```
você grava a tela ──► IA assiste com som ──► "vi isto no segundo X" ──► você confere
                                                         │
                                       vai mexer? ───────┤
                                                         ▼
                        montador: pronto + não mexer + parar ──► IA trabalha na cópia ──► PARA ──► você confere
```

## 5. Testes

`node kit/teste.js` cobre: pedido completo, parte faltando, tudo vazio, parte 3 sem ponto de parada, pedido com vídeo e
os sinais de parada reconhecidos.

## 6. Agendamento

Não há nada agendado: o kit é usado na hora, a cada problema. Se você deixar a IA trabalhando sozinha (por exemplo, o
modo persistente do Codex), o pedido com limite vai junto, e você confere no fim.
