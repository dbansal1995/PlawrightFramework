import { faker } from "@faker-js/faker";


const person=faker.person.fullName();
const number=faker.number.int({min:10,max:10000})
const email=person+number+"@email.com";

const TelNo=faker.phone.number();

console.log(email)


export const UserCredentials={

USERNAME:""+email+"",
PASSWORD:"Testing@123"

}

export const RegisterUser={

FIRST_NAME:"",
LAST_NAME:"",
EMAIL:""+email+"",
TELEPHONE_NO: ""+TelNo+"",
PASSWORD:"Testing@123"

}


export const ProductInfo={

    PRODUCT_NAME:"Macbook"

}