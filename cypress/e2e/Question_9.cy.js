
//Method to fetch all posts.
describe("HTTP Request", function(){
  it("Get Call - All Posts", function(){
     cy.request("GET", "https://jsonplaceholder.typicode.com/posts")
    .its("status")
    .should("equal", 200);
  })
//Method to fetch app post made with userId 1 and return the number of posts made by the userId
it("Get Call - With Userid 1", function(){
    cy.request({
     method:"GET",
     url: "https://jsonplaceholder.typicode.com/posts"
    })
   .then((response)=>{
    expect(response.status).to.eq(200)
  const postsuserId = response.body[0].userId
  return postsuserId.body.to.have.length(10)
  })
  })
  })
