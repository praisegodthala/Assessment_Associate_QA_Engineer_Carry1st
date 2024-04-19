
//Method to fetch all users.
describe("HTTP Request", function(){
  it("Get Call - All Users", function(){
     cy.request("GET", "https://jsonplaceholder.typicode.com/users")
    .its("status")
    .should("equal", 200);
  })
})