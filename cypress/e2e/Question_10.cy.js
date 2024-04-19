
//Method to fetch all users.
describe("HTTP Request", function(){
  it("Get All Users", function(){
    cy.request({
      method:"GET",
      url: "https://jsonplaceholder.typicode.com/users"
     })
    .then((response)=>{
     expect(response.status).to.eq(200)
  })
  })
  //Method to print a user’s name, email,and address to console
  it("Get user's name, email, and address", function(){
    cy.request({
      method:"GET",
      url: "https://jsonplaceholder.typicode.com/users?id=5"
     })
    .then((response)=>{
     expect(response.status).to.eq(200);
     cy.log(`name: ${response.body[0].name}`,`username: ${response.body[0].username}`,`email: ${response.body[0].email}`)
     //Print a user’s name, email,and address to console 
     //cy.log(`name: ${response.body[0].name}`,`username: ${response.body[0].username}`,`email: ${response.body[0].email}`)
  })
  })
  //Method to get userid = 5 user’s associated posts
  it("Get All Posts with userId 5", function(){
    cy.request({
     method:"GET",
     url: "https://jsonplaceholder.typicode.com/posts?userId=5"
    })
   .then((response)=>{
    expect(response.status).to.eq(200)
})
  })
})




