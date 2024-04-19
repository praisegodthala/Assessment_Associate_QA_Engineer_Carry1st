
//Method to fetch all posts.
describe("HTTP Request", function(){
  it("Get Call - All Posts", function(){
    cy.request({
      method:"GET",
      url: "https://jsonplaceholder.typicode.com/posts"
     })
    .then((response)=>{
     expect(response.status).to.eq(200)
  })
})
//Method to fetch app post made with userId 1 and return the number of posts made by the userId
it("Get All Posts with userId 1", function(){
    cy.request({
     method:"GET",
     url: "https://jsonplaceholder.typicode.com/posts?userId=1"
    })
   .then((response)=>{
    expect(response.status).to.eq(200)
  })
  return
})
})
