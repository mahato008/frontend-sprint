"use strict";
// // let hobbies: Array<string>;
function login(u) {
    console.log(u.name);
    if ('permissions' in u) {
        console.log(u.permissions); // TypeScript error
    }
}
// interface Credentials{
//     password:string;
//     email:string;
// }
// let cred : Credentials;
// cred={
//     password:'abc',
//     email: "ravi_mahato@outlook.com"
// };
// class AutheCredential implements Credentials{
//     email:string;
//     password:string;
//     constructor(cred:Credentials) {
//         this.email = cred.email;
//         this.password = cred.password;
//     }
// }
// function login(credentials:Credentials){
// console.log(credentials);
// }
// login(new AutheCredential(cred))
// let userid: string | number='abc';
// userid=23
// let  user:{
//    name: string,
//     age: number,
//     isAdmin: boolean,
//     id:number
// };
// user={
//     name: 'max',
//     age:34,
//     isAdmin: true,
//     id:4354354
// }
// let username: string;
// //username= 34;
// username =34;
// let userAge =34;
