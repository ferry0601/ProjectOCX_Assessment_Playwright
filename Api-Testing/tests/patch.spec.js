const {test,expect} = require('@playwright/test');
const {ApiHelper} = require('../utils/ApiHelper');
const { get } = require('node:http');
const { exitCode } = require('node:process');

const api = new ApiHelper();

test.describe('patch - positive',()=>{

    test('/patch - positive ',async()=>{
            const res = await api.patchRequest('/posts/1',{title:'ini title baru'});
            expect(res.status()).toBe(200);
    
            const getPatch = await api.getRequest('/posts/1');
            const body = await getPatch.json();
            // expect(body.title).toBe('ini title baru');
            //fake API is static 
        });



});


test.describe('patch - negative', ()=>{
    const data1 = {};
    const data2 = {xyz:''};
    
    test('empty data', async()=>{

        const res = await api.patchRequest('/posts/1',data1);
        expect(res.status()).toBe(200);

    });

    test('random field', async()=>{

        const res = await api.patchRequest('/posts/1', data2);
        expect(res.status()).toBe(200);
        

    });



});