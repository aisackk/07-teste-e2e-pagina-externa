describe("Tela de login", function() {

    beforeEach(function() {
        cy.visit("https://www.hipertrofia.org/forum")

    })

    it("Deve fazer login com sucesso", function() {
        cy.get("login_popup_email").type("marcela-barreira@tuamaeaquelaursa.com")
        cy.get("#password").type("~9E;E9=+U;$g_r3")
        cy.get("button").click()

        cy.url().should("include", "sucesso.html")
        cy.contains("h2", "Você logou com sucesso!").should("be.visible")
    })

    it("Deve exibir mensagem de erro ao inserir credenciais inválidas", function() {
        cy.get("#username").type("email_invalido")
        cy.get("#password").type("senha_errada")
        cy.get("button").click()

        cy.get("#errorMessage").should('contain',"A senha informada está incorreta. Por favor, tente novamente (certifique-se de verificar a tecla Caps Lock).")
    })
})