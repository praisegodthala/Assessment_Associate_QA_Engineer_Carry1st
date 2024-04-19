const cypress = require("cypress");

//Method to fetch all users.
describe("HTTP Request", function(){
  it("Creates an authentication token", function(){
    cy.request("POST","https://restful-booker.herokuapp.com/auth",{
      username: "admin",
      password: "password123"
     })
    .then((response)=>{
     expect(response.status).to.eq(200);
     const authToken = response.body.token;
     cypress.env('authToken',authToken);
  })
  })
  //Get all bookingIDs
  it("Get All boooking IDs", function(){
    cy.request({
     method:"GET",
     url: "https://restful-booker.herokuapp.com/booking",
     headers: {
      Authorization: `Bearer ${authToken}`}
    })
   .then((response)=>{
    expect(response.status).to.eq(200)
    })
    })
    //Create a Booking
    it("Creates a Booking", function(){
      cy.request({
        method:"POST",
        url: "https://restful-booker.herokuapp.com/booking",
        headers: {
         Authorization: `Bearer ${authToken}`},
         body:
         {
          firstname: "Praisegod",
          lastname: "Thala",
          totalprice: 100,
          depositpaid: true,
          bookingdates: {
              checkin: "2024-06-01",
              checkout: "2024-06-25"
          },
          additionalneeds: "Breakfast"
       }
      })
      .then((response)=>{
       expect(response.status).to.eq(200)
    })
})
//Update a booking
it("Updates a Booking", function(){
  cy.request({
    method:"PUT",
    url: "https://restful-booker.herokuapp.com/booking/bookingid=3011",
    headers: {
     Authorization: `Bearer ${authToken}`},
     body:
     {
      bookingdates: {
          checkin: "2024-04-26",
          checkout: "2024-05-01"
      },
      additionalneeds: "Breakfast and Lunch"
   }
  })
  .then((response)=>{
   expect(response.status).to.eq(200)
})
})
})



