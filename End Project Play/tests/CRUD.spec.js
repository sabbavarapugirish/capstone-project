const { test, expect }=require('@playwright/test');
test.use({
    ignoreHTTPSErrors:true
})
test("API Get Request", async ({ request }) => {
  const response=await request.get('https://reqres.in/api/users/2')
  expect(response.status()).toBe(200)
  const text=await response.text()
  expect(text).toContain('Janet')
  console.log(await response.json())
})
 
 
test("api post request", async ({ request }) => {
    const response = await request.post("https://reqres.in/api/users", {
      data: {
        name: "Hedwdw",
        job: "CEO637",
      },
    });
    expect(response.status()).toBe(201);
    const text = await response.text();
    expect(text).toContain("Hedwdw");
    console.log(await response.json());
  });
 
 
  test("API Put Request", async({request}) =>{
    const response = await request.put('https://reqres.in/api/users/2',{
        data: {
            "name": "Thor2435",
            "job": "Entrepreneur232"
        }
    });
    expect(response.status()).toBe(200);
    const text=await response.text();
    expect(text).toContain('Thor2435');
    console.log(await response.json());
});
 
 
test("API Delete Request", async({request}) =>{
    const response = await request.delete('https://reqres.in/api/users/2',{
        data: {
            "name": "TThor2435",
            "job": "Entrepreneur232"
        }
    });
    expect(response.status()).toBe(204);
    const text=await response.text();
});
 