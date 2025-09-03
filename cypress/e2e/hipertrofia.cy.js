describe("Tela de login", function() {

    beforeEach(function() {
        cy.visit("https://www.hipertrofia.org/forum")
    })

    it("Deve fazer login com sucesso", function() {
        cy.get("#login_popup_email").type("marcela-barreira@tuamaeaquelaursa.com")
        cy.get("#login_popup_password").type("~9E;E9=+U;$g_r3")
        cy.get("button[name='_processLogin']").click

        cy.url().should("include", "/?_fromLogin=1")
        cy.contains("h2", "Você logou com sucesso!").should("be.visible")
    })

//    // it("Deve exibir mensagem de erro ao inserir credenciais inválidas", function() {
//         cy.get("#login_popup_email").type("email_invalido", { force: true })
//         cy.get("#login_popup_password").type("senha_errada", { force: true })
//         cy.get("button[type='submit'][name='_processLogin'][value='usernamepassword']").click({ force: true })

//         cy.contains("A senha informada está incorreta. Por favor, tente novamente (certifique-se de verificar a tecla Caps Lock).").should("be.visible")
//     })
})