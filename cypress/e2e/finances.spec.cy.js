// 1 cria um arquivo de teste no Cypress
// 2 define o contexto do teste
// 3 define o que deve acontecer antes de cada teste
// 4 define o primeiro teste de cadastro
// 5 ctrl + j no terminal e executa no bash o comando `npx cypress open`
// 6 no Cypress. abre e2e testing
// 7 start e2e pelo chrome


// context: é um bloco que agrupa testes relacionados
// it: é um teste individual dentro do contexto
// cy: é a biblioteca que permite interagir com a aplicação web
// .get: é um comando para selecionar elementos na página
// #: é um seletor CSS que identifica elementos pelo ID
// .: é um seletor CSS que identifica elementos pela classe
// [atributo = valor]: é um seletor CSS com um atributo específico
// .contains: é um comando que verifica se um elemento contém um texto específico
// .click: é um comando que simula um clique em um elemento
// .type: é um comando que simula a digitação de texto em um campo de entrada
// .should: é um comando que verifica uma condição em um elemento selecionado
// have.length: é uma asserção que verifica o número de elementos selecionados
// it.only: é usado para executar apenas um teste específico, ignorando os outros
// beforeEach: é um gancho que executa um código antes de cada teste dentro do contexto
// .viewport: é um comando que define o tamanho da janela de visualização
// .each: é um comando que faz varredura em lista, em cada elemento.

// PARA TESTAR MOBILE
// npx cypress open --config viewportWidth=411,viewportHeight=823: 
// abre o Cypress com uma janela de visualização específica

// PARA GERAR VÍDEO
// npx cypress run --config viewportWidth=411,viewportHeight=823: 

// adiciona o comando de referência do Cypress
///<reference types="cypress" /> 

import { format, prepareLocalStorage } from '../support/utils'

// define o contexto
context('Dev Finances', () => {

  // executa antes de cada teste, abrir o link e verificar se a tabela está vazia
  beforeEach(() => {
    cy.visit('https://devfinance-agilizei.netlify.app/#', {
      onBeforeLoad: (win) => { // faz o preenchimento automático importando os dados
        prepareLocalStorage(win)
      }
    }) // Acessa a página

    //cy.get('#data-table tbody tr').should('have.length', 0) // Verifica se não há linhas na tabela
  });

  // define o primeiro teste, adicionando entradas financeira
  it('Cadastro de entradas', () => {
    cy.get('#transaction .button').click() // Pelo Id + classe
    cy.get('#description').type('Mesada') // Pelo ID
    cy.get('[name=amount]').type('10') // Pelo atributo name
    cy.get('[type=date]').type('2025-08-14') // Pelo atributo type
    cy.get('button').contains('Salvar').click() // Seleciona o botão pelo texto

    // Verifica se a tabela foi atualizada com a nova entrada
    cy.get('#data-table tbody tr').should('have.length', 3) // Verifica se há uma linha na tabela

  });

  // define o segundo teste, adicionando saídas financeiras
  it('Cadastro de saídas', () => {
    cy.get('#transaction .button').click() // Pelo Id + classe
    cy.get('#description').type('Conta de Luz') // Pelo ID
    cy.get('[name=amount]').type('-5') // Pelo atributo name
    cy.get('[type=date]').type('2025-08-14') // Pelo atributo type
    cy.get('button').contains('Salvar').click() // Seleciona o botão pelo texto

    // Verifica se a tabela foi atualizada com a nova saída
    cy.get('#data-table tbody tr').should('have.length', 3) // Verifica se há duas linhas na tabela
  });

  // define o terceiro teste, removendo entradas e saídas financeiras
  it('Remover entradas e saídas', () => {
    // // cria uma constante para as entradas e saídas
    // const entrada = 'Mesada'
    // const saida = 'Conta de Luz'

    // // adiciona uma entrada financeira
    // cy.get('#transaction .button').click() // Pelo Id + classe
    // cy.get('#description').type(entrada) // Pelo ID
    // cy.get('[name=amount]').type('100') // Pelo atributo name
    // cy.get('[type=date]').type('2025-08-14') // Pelo atributo type
    // cy.get('button').contains('Salvar').click() // Seleciona o botão pelo texto

    // // adiciona uma saída financeira
    // cy.get('#transaction .button').click() // Pelo Id + classe
    // cy.get('#description').type(saida) // Pelo ID
    // cy.get('[name=amount]').type('-10') // Pelo atributo name
    // cy.get('[type=date]').type('2025-08-14') // Pelo atributo type
    // cy.get('button').contains('Salvar').click() // Seleciona o botão pelo texto

    // Busca as entradas e saídas na tabela e remove por elemento Pai
    cy.get('td.description')
      .contains("Mesada") // Verifica se a entrada foi cadastrada
      .parent() // Seleciona o elemento pai do texto
      .find('img[onclick*=remove]') // Seleciona a imagem de remover
      .click() // Clica na imagem de remover

    // Busca entradas ou saídas na tabela e remove por elemento Irmão
    cy.get('td.description')
      .contains('Suco Kapo') // Verifica se a entrada foi cadastrada
      .siblings() // Seleciona o elemento irmão do texto
      .children('img[onclick*=remove]') // Seleciona o elemento filho com a imagem de remover
      .click() // Clica na imagem de remover

    cy.get('#data-table tbody tr').should('have.length', 0) // Verifica se a tabela está vazia
  });

  it('Validar saldo com diversas transações', () => {
    let incomes = 0
    let expenses = 0

    cy.get('#data-table tbody tr')
      .each(($el, index, $list) => {

        cy.get($el).find('td.income, td.expense')
          .invoke('text')
          .then(text => {
            if (text.includes('-')) {
              expenses = expenses + format(text)
            } else {
              incomes = incomes + format(text)
            }

            cy.log('entradas', incomes)
            cy.log('saidas', expenses)

          })

      })
    cy.get('#totalDisplay')
      .invoke('text')
      .then(text => {

        let formattedTotalDisplay = format(text)
        let expectedTotal = incomes + expenses

        expect(formattedTotalDisplay).to.eq(expectedTotal)

      })

  });



});

//npx cypress open

// - Entender o fluxo manualmente
// - Mapear os elementos interativos
// - Descrever as interações com o Cypress
// - Adicionar asserções necessárias