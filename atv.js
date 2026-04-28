function gerarCasos(condicoes) {
  const total = Math.pow(2, condicoes.length);
  const casos = [];

  for (let i = 0; i < total; i++) {
    const caso = [];

    for (let j = 0; j < condicoes.length; j++) {
      const valor = (i & (1 << j)) !== 0;

      caso.push({
        pergunta: condicoes[j],
        valor: valor
      });
    }

    casos.push(caso);
  }

  return casos;
}

const condicoes = [
  "Usuário é maior de idade?",
  "Tem conta ativa?",
  "Possui limite de crédito?",
  "É cliente premium?"
];

const casos = gerarCasos(condicoes);

console.log("Total de casos:", casos.length);

casos.slice(0, 5).forEach((caso, index) => {
  console.log(`\nCaso ${index + 1}:`);
  caso.forEach(item => {
    console.log(`${item.pergunta} -> ${item.valor}`);
  });
});