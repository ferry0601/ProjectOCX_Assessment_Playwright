const {test,expect} = require("@playwright/test");
const {ApiHelper} = require("../utils/ApiHelper");


const api = new ApiHelper();
const start = performance.now();

test.describe("only get posts",()=>{

  test.describe("Positive posts",()=>{

    test("Get /posts - positive", async ()=>{
      const response = await api.getRequest('/posts');
      expect(response.status()).toBe(200);

      const body = await response.json();
      
      expect(body.length).toBe(100);
      expect(Array.isArray(body)).toBeTruthy();
      const duration = performance.now() - start;
      expect(duration).toBeLessThan(2000);
      expect(body[0]).toMatchObject({
        userId: expect.any(Number),
        id: expect.any(Number),
        title: expect.any(String),
        body: expect.any(String)
      });
      
    });


    test('GET /posts/1 - positive', async () => {
      const res = await api.getRequest('/posts/1');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.id).toBe(1);

      const duration = performance.now() - start;
      expect(duration).toBeLessThan(2000);
      expect(body).toHaveProperty("userId","id","title","body");
    });

    test("Get /posts/1/comments - positive", async ()=>{
      const response = await api.getRequest('/posts/1/comments');
      expect(response.status()).toBe(200);

      const body = await response.json();
      
      expect(body.length).toBeGreaterThan(0);
      expect(Array.isArray(body)).toBeTruthy();
      const duration = performance.now() - start;
      expect(duration).toBeLessThan(2000);

      for(const post of body){
        expect(post.postId).toBe(1);
      }
      
    });



  });

  test.describe("Negative posts",()=>{

    test('Get /postss - Negative',async ()=>{
      const response = await api.getRequest('/postsss');
      expect(response.status()).toBe(404);
    });

    test('GET /posts/999 - negative', async () => {
      const res = await api.getRequest('/posts/999999');
      expect(res.status()).toBe(404);
    });

    test('GET /posts/abc - negative', async () => {
      const res = await api.getRequest('/posts/abc');
      expect(res.status()).toBe(404);
    });

    test('GET /posts/-1 - negative', async () => {
      const res = await api.getRequest('/posts/-1');
      expect(res.status()).toBe(404);
    });

    test('GET /posts/0 - negative', async () => {
      const res = await api.getRequest('/posts/0');
      expect(res.status()).toBe(404);
    });

    test('GET /posts/999/comments - negative', async () => {
      const res = await api.getRequest('/posts/999/comments');
      expect(res.status()).toBe(200);
      const body = await res.json();
      expect(body.length).toBe(0);
    });

    test('GET /posts/abc/comments - negative', async () => {
      const res = await api.getRequest('/posts/abc/comments');
      expect(res.status()).toBe(200);
      const body = await res.json();
      expect(body.length).toBe(0);
    });

    test('GET /posts//comments - negative', async () => {
      const res = await api.getRequest('/posts//comments');
      expect(res.status()).toBe(404);
    });

  });

});



test.describe("only get /comments",async ()=>{

  test.describe(" /comments - positive",()=>{

    test('GET /comments - positive', async () => {
      const res = await api.getRequest('/comments');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBe(500);
    });

    test('GET /comments?postId=1 - positive', async () => {
      const res = await api.getRequest('/comments?postId=1');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBeGreaterThan(0);
      expect(Array.isArray(body)).toBeTruthy();
      const duration = performance.now() - start;
      expect(duration).toBeLessThan(5000);

      body.forEach(comment => {
        expect(comment.postId).toBe(1);
        });
      });

    
    test('GET /comments?postId=1&id=1 - positive', async () => {
      const res = await api.getRequest('/comments?postId=1&id=1');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBe(1);

    });  

        

  });


  test.describe("/comments - negative",()=>
  {
    test('GET /comments?postId=999 - negative', async () => {
      const res = await api.getRequest('/comments?postId=999');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBe(0);

    });

    test('GET /comments?postId=abc - negative', async () => {
      const res = await api.getRequest('/comments?postId=abc');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBe(0);

    });

    test('GET /comments?postIdx=1 - negative', async () => {
      const res = await api.getRequest('/comments?postIdx=1');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBeGreaterThan(1);

    });

    test('GET /comments?postId=1&x=1 - negative', async () => {
      const res = await api.getRequest('/comments?postId=1&x=1');
      expect(res.status()).toBe(200);

      const body = await res.json();
      expect(body.length).toBeGreaterThan(1);

    });




  });
  
  
});
