

// // let hobbies: Array<string>;

// let hobbies :string[];

// let hoibiies:{name:string; age:number}[]


// // hoibiies =['Sports','Cooking', 'Dancing']

// function add( a:number, b:number ){
//     const result =a+b;
//     console.log(result)
//     return result;
// }

// type AddFn = (a:number,b:number)=>number

// function calculate(a:number,b:number,calcFn:AddFn){
// calcFn(a,b);
// }
    


// // calculate(2,5,add)
// type Admin={
//     permission: string[]
// };

// type AppUser = {
//     userName: string;
// }

// type AppAdmin =Admin & AppUser;




// let admin: AppAdmin;
// admin ={
//     permission:['login'],
//     userName: "Max"
// }


// interface Admin {
//     permission: string[]
// };

// interface AppUser {
//     userName: string;
// }

// interface AppAdmin  extends Admin,AppUser{
//     password:string
// }


// let admin: AppAdmin;
// admin ={
//     permission:['login'],
//     userName: "Max",
//     password:"bhgjhjk"
// }



// type Role = 'admin' | 'user'| 'editor';


//  let role: Role;

//  function performAction(action:string, role:Role){
//     if(role==='admin' && typeof action === 'string'){

//     }
//  }


// class User{
//     name="Ravi";

// }

// class Admin {
//     name="Admin";
//     permission=["create","delete"];

// }

// function showDetails(persion:User | Admin){
//     if(persion instanceof Admin ){
//         console.log(persion.permission);

//     }
//  console.log(persion.name);
// }


// showDetails(new User)
type User = {
    name: string;
    age: number;
};

type Admin = {
    name: string;
    age: number;
    permissions: string[];
};

function login(u: User | Admin) {

    console.log(u.name);
if('permissions' in u){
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