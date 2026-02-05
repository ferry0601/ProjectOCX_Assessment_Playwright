const {request} = require("@playwright/test");


class ApiHelper{
    constructor(){
        this.BASE_URL = 'https://jsonplaceholder.typicode.com';
    }

    async getRequest(endpoint){
        const req = await request.newContext();
        const response = await req.get(`${this.BASE_URL}${endpoint}`);
        return response;
    }

    async postRequest(endpoint,data){
        const req = await request.newContext();
        const response = await req.post(`${this.BASE_URL}${endpoint}`,{data});
        return response;
    }

    async putRequest(endpoint,data){
        const req = await request.newContext();
        const response = await req.put(`${this.BASE_URL}${endpoint}`,{data});
        return response;
    }

    async patchRequest(endpoint,data){
        const req = await request.newContext();
        const response = await req.patch(`${this.BASE_URL}${endpoint}`,{data});
        return response;
    }

    async deleteRequest(endpoint){
        const req = await request.newContext();
        const response = await req.delete(`${this.BASE_URL}${endpoint}`);
        return response;
    }
}

module.exports = {ApiHelper};