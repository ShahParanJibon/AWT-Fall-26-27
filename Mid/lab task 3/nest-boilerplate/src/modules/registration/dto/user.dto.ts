import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MinLength, IsInt, Min, Max, IsIn } from "class-validator";

export class CreateUserDto {
    @IsString()
    @IsNotEmpty({message:"Name is mandatory"})
    @MinLength(3)
    fullName!:string;

    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/,{message:'Password must be match with the foramat'})
    password!:string;

    @IsInt()
    @Min(18)
    @Max(60)
    age!:number;

    @IsString()
    @IsNotEmpty()
    @Matches(/^01\d{9}$/)
    phone!:string;

    @IsString()
    @IsNotEmpty()
    @IsIn(["student","teacher"])
    accountType!:string;

    @IsOptional()
    @IsString()
    @MinLength(10)
    address?:string;
}

export class UpdateUserDto {
    @IsString()
    @IsNotEmpty({message:"Name is mandatory"})
    @MinLength(3)
    fullName!:string;

    @IsEmail()
    @IsNotEmpty()
    email!:string;

    @IsString()
    @IsNotEmpty()
    password!:string;

    @IsInt()
    @Min(18)
    @Max(60)
    age!:number;

    @IsString()
    @IsNotEmpty()
    @Matches(/^01\d{9}$/)
    phone!:string;

    @IsString()
    @IsNotEmpty()
    @IsIn(["student","teacher"])
    accountType!:string;

    @IsOptional()
    @IsString()
    @MinLength(10)
    address?:string;
}