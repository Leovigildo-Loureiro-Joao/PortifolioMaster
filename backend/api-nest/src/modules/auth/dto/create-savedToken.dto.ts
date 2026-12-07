import { IsDate, IsNotEmpty, IsString, IsUUID } from "class-validator"

export class CreateSavedTokenDto{

    @IsNotEmpty()
    @IsUUID()
    user_id!:string   
    
    @IsNotEmpty()
    @IsDate()
    expiresAt!:Date 

    @IsNotEmpty()
    @IsString()
    purpose!:string   
     

}