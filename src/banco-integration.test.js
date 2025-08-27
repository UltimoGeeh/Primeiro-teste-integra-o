const bancoService = require ('./banco.service');

test('Deve criar uma conta com sucesso', function() {
    const novaConta = bancoService.createAccount("Rogerio", 1000);

    expect(novaConta.nome).toBe("Rogerio")

    expect(novaConta.saldo).toBe(1000)
} )

test('Deve retornar a conta pelo nome', function() {
    const conta = bancoService.getAccountByName("Rogerio")

    expect(conta.nome).toBe("Rogerio")
})

test("Deve listar todas as contas criadas", () => {
  const contas = bancoService.listAccounts();

  expect(contas.length).toBe(1);
  expect(contas).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ nome: "Rogerio" }),
    ])
  );
});

 // att 25/08


test('Verificar se o nome está vazio', function() {
    const conta = bancoService.createAccount("")
})

test('Verificar se o Saldo Inicial está abaixo de 0', function() {
  const resultado = bancoService.createAccount('Igor', -100)
  expect(resultado).toBe('saldo inicial não pode ser negativo')
})

test('Verificar se o nome é admin', function() {
    const resultado = bancoService.createAccount("admin", 100, 20)
    expect(resultado).toBe("nome de usuário não pode ser admin")
})

test("Verificar se a idade é menor de 18", function() {
    const resultado = bancoService.createAccount("Jeniffer", 200, 15)
    expect(resultado).toBe("idade mínima é 18 anos")
})

test("Verificar se o nome é obrigatório", function() {
    const resultado = bancoService.getAccountByName("")
    expect(resultado).toBe("nome é obrigatório")
})