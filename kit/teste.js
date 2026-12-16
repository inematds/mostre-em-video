// Teste do montador: node kit/teste.js  (sai 0 se tudo passou)
"use strict";
const assert = require("assert");
const { montarPedido, temSinalDeParada } = require("./montador.js");

let n = 0;
function caso(nome, fn) { fn(); n++; console.log("ok -", nome); }

caso("pedido completo sai com as três partes", () => {
  const r = montarPedido({
    pronto: "Ache o erro que aparece neste vídeo e corrija.",
    naoMexer: "Trabalhe só na cópia, não apague nada.",
    parar: "Pare antes de publicar, pra eu conferir."
  });
  assert.strictEqual(r.ok, true);
  assert.match(r.texto, /1\. O que eu quero pronto: Ache o erro/);
  assert.match(r.texto, /2\. Onde você não pode mexer: Trabalhe só na cópia/);
  assert.match(r.texto, /3\. Quando você tem que parar e me chamar: Pare antes de publicar/);
  assert.match(r.texto, /Não chute/);
  assert.deepStrictEqual(r.avisos, []);
});

caso("faltando uma parte, não monta e diz qual", () => {
  const r = montarPedido({ pronto: "Corrija o botão que some na tela.", parar: "Pare antes de publicar." });
  assert.strictEqual(r.ok, false);
  assert.strictEqual(r.texto, "");
  assert.deepStrictEqual(r.faltando, ["onde a IA não pode mexer"]);
});

caso("tudo vazio lista as três faltas", () => {
  const r = montarPedido({ pronto: "  ", naoMexer: "", parar: null });
  assert.strictEqual(r.faltando.length, 3);
});

caso("parte 3 sem momento de parar gera aviso", () => {
  const r = montarPedido({
    pronto: "Arrume o relatório de vendas do mês.",
    naoMexer: "Não mexa na planilha original.",
    parar: "Faça direito."
  });
  assert.strictEqual(r.ok, true);
  assert.strictEqual(r.avisos.length, 1);
  assert.match(r.avisos[0], /parte 3/);
});

caso("com vídeo, pede para assistir com som e dar o segundo", () => {
  const r = montarPedido({
    pronto: "Diga o que apareceu na tela na hora do apito.",
    naoMexer: "Não altere nada no sistema.",
    parar: "Me chame antes de qualquer mudança.",
    video: "gravação da tela do cliente, 40 segundos"
  });
  assert.match(r.texto, /^Estou mandando um vídeo: gravação da tela do cliente/);
  assert.match(r.texto, /com o som/);
  assert.match(r.texto, /segundo de cada coisa/);
});

caso("sinais de parada reconhecidos", () => {
  assert.strictEqual(temSinalDeParada("Me avise antes de enviar"), true);
  assert.strictEqual(temSinalDeParada("NÃO PUBLIQUE nada"), true);
  assert.strictEqual(temSinalDeParada("capriche"), false);
});

console.log(`\n${n} casos passaram`);
