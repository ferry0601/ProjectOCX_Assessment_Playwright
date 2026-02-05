const {test,expect} = require('@playwright/test');
const {ApiHelper} = require('../utils/ApiHelper');

const api = new ApiHelper();

test.describe('delete - positive',()=>{

    test('/delete - positive ',async()=>{
            const res = await api.deleteRequest('/posts/1');
            expect(res.status()).toBe(200);
    
            const getData = await api.getRequest('/posts/1');
            const body = await getData.json();
            // expect(body).toBe(0);
            //fake API is static 
        });



});


test.describe('delete - negative', ()=>{
    
    test('posts/999', async()=>{

        const res = await api.deleteRequest('/posts/999');
        expect(res.status()).toBe(200);

    });

    test('posts/1 2x', async()=>{

        const res = await api.deleteRequest('/posts/1');
        const res2 = await api.deleteRequest('/posts/1');
        expect(res.status()).toBe(200);
        expect(res2.status()).toBe(200);

    });



});