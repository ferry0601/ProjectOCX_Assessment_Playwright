const {test,expect} = require('@playwright/test');
const {ApiHelper} = require('../utils/ApiHelper');
const { get } = require('node:http');

const api = new ApiHelper();

test.describe('put - positive',()=>{
    const dataValid = {userId:1,id:1,title:'apa ya',body:'isi asal aja'};
    test('put posts/1', async()=>{
        const res = await api.putRequest('/posts/1',dataValid);
        expect(res.status()).toBe(200);

        const getPut = await api.getRequest('/posts/1');
        const body = await getPut.json();
        // expect(body.title).toBe('apa ya');

        //because data fakeAPI static so I dont use expect for check data changed
    });



});


test.describe('put - negative',()=>{

    const dataInvalid1 = {};
    const dataInvalid2 = {userId:1,id:"x",title:'apa ya',body:'isi asal aja'};
    const dataValid = {userId:1,id:1,title:'apa ya',body:'isi asal aja'};


    test('endpoint put false',async()=>{
        const res = await api.putRequest('/posts/999',dataValid);
        expect(res.status()).toBe(500);

        const getPut = await api.getRequest('/posts/999');
        expect(getPut.status()).toBe(404);
        //fake API is static 
    });


    test('put empty data',async()=>{

        const res = await api.putRequest('/posts/1',dataInvalid1);
        expect(res.status()).toBe(200);

        //fake API is static so I don't use expect for check data
    });

    test('put false data type',async()=>{

        const res = await api.putRequest('/posts/1',dataInvalid2);
        expect(res.status()).toBe(200);

        //fake API is static so I don't use expect for check data
    });



});