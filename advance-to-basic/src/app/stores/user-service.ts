import { Service } from '@angular/core';

@Service()
export class UserService {

    userList()
    {
        return [
            {id:1,name:'sabiya',age:31,city:'pune'},
            {id:2,name:'pranali',age:29,city:'mumbai'},
            {id:3,name:'sayali',age:30,city:'delhi'},
            {id:4,name:'shoaib',age:34,city:'bangalore'},
            {id:5,name:'akash',age:32,city:'bangalore'},
            {id:6,name:'aniket',age:32,city:'gudgaon'},
        ]
    }
}
