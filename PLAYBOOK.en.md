# Playbook · Show it on video, from an empty folder to a working kit

For anyone who wants to build their own kit for showing a problem on video and setting limits on what the AI can do, or adapt it for their team.

## 1. Folder tree

```
mostre-em-video/
├── kit/
│   ├── index.html            # browser-based request builder
│   ├── montador.js           # montarPedido() — browser and Node
│   ├── teste.js              # tests (node kit/teste.js)
│   ├── pedido-video.txt      # request to send with the video
│   ├── pedido-com-limite.txt # example showing all three parts
│   └── roteiro-gravacao.md   # recording checklist
└── guia/                     # page for nontechnical readers (PT, en/, es/)
```

## 2. Steps

1. **Create the folder and initialize Git** with `mkdir mostre-em-video && cd mostre-em-video && git init`.
2. **Write the request to send with the video** (`kit/pedido-video.txt`). Have the AI first describe what it saw and heard, give the timestamp for each observation, and say what it couldn't see. Only then should it suggest a cause. Require your approval before it changes anything in the system.
3. **Write the recording checklist** (`kit/roteiro-gravacao.md`). Cover what to do before recording (close anything irrelevant, hide sensitive data, turn on audio), while recording (say what you're trying to do, say “right here” when it happens, repeat the action if the issue disappears quickly), and when sending the video.
4. **Write the request builder** (`kit/montador.js`). It takes `{pronto, naoMexer, parar, video}` and returns `{ok, faltando, avisos, texto}`. All three parts are required to build the request. If part 3 has no stop word, the builder shows a warning.
5. **Run the tests.** `node kit/teste.js` should print `6 casos passaram`.
6. **Build the request builder page** (`kit/index.html`) with three fields, a Build button, and a Copy button. The page loads `montador.js`.
7. **Open it locally.** Run `python3 -m http.server 8092 --bind 127.0.0.1` and test at `http://127.0.0.1:8092/kit/`.

## 3. Prompt for Claude Code or Codex to build the kit with you

```text
I want to build a kit with three pieces in a new folder called mostre-em-video:
1. kit/pedido-video.txt: a request to send with a screen recording. The AI should first describe what it saw and heard,
   give the timestamp for each observation, and say what it couldn't see. Only then should it suggest likely causes.
   Get my approval before changing anything.
2. kit/roteiro-gravacao.md: a checklist for recording 30 to 90 seconds of the problem without exposing personal data.
3. kit/montador.js + kit/index.html: a builder for a request with clear limits (what I want done, what to leave alone,
   and when to stop). Build the request only if all three parts are present. Write Node tests in kit/teste.js and run them.
Show me the plan and wait for my approval before creating files.
```

## 4. Diagram

```
you record your screen ──► AI watches with audio ──► "I saw this at second X" ──► you check
                                                                  │
                                       changes needed? ───────────┤
                                                                  ▼
                      builder: what to finish + leave alone + when to stop ──► AI works on the copy ──► STOPS ──► you check
```

## 5. Tests

`node kit/teste.js` covers a complete request, a missing part, all fields empty, part 3 with no stopping point, a request with a video, and recognition of stop signals.

## 6. Scheduling

The kit runs on demand whenever a problem comes up. If you leave the AI to work on its own, for example in Codex's persistent mode, include the request with its limits and check the result at the end.