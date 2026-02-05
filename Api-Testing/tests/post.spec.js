const {test, expect} = require('@playwright/test');
const {ApiHelper} = require('../utils/ApiHelper');

const api = new ApiHelper();
const start = performance.now();

test.describe("POST /posts - positive", ()=>{
    const dataValid = {userId: 11,id: 1,title: "title asalan aja",
        body: "apaan ya dak tau kok tanya saya",reels:"apa ya"};
    
    test('/posts - positive',async()=>{
        const res = await api.postRequest('/posts',dataValid);
        expect(res.status()).toBe(201);
        const duration = performance.now() - start;
        expect(duration).toBeLessThan(3000);

        // const getPost = await api.getRequest('/posts?userId=11');
        // expect(getPost.status()).toBe(200);
        // const body = await getPost.json();
        // expect(body.length).toBeGreaterThan(0);
        // expect(body).toHaveProperty('reels');


    });

    

});


test.describe('post - negative',()=>{

    const dataInvalid1 = {};
    const dataInvalid2 = {userId:11,id:2,body:'titlenya hilang'};
    const dataInvalid3 = {userId:"11",id:3,title:"ok",body:"userId string"};

    test('/posts data empty - negative',async()=>{
        const res = await api.postRequest('/posts',dataInvalid1);
        expect(res.status()).toBe(201);

        //coz data fakeAPI static so I dont use expect for check data true {}
    });

    test('/posts no title - negative',async()=>{
        const res = await api.postRequest('/posts',dataInvalid2);
        expect(res.status()).toBe(201);

        //coz data fakeAPI static so I dont use expect for check data true title = ''
    });

    test('/posts userId string - negative',async()=>{
        const res = await api.postRequest('/posts',dataInvalid3);
        expect(res.status()).toBe(201);

        //coz data fakeAPI static so I dont use expect for check data true userId =11
    });


});