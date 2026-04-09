<<<<<<< HEAD
export class CreateBookingDto {}
=======
import { IsBoolean, IsInt, IsString, MaxLength } from "class-validator";

export class CreateBookingDto {
    @IsInt()
    id: number;

    @IsInt()
    listing: number;

    @IsString()
    @MaxLength(100)
    user: string;

    @IsString()
    @MaxLength(10)
    date: string;

    @IsString()
    @MaxLength(10)
    arrival: string;

    @IsString()
    @MaxLength(10)
    departure: string;

    @IsBoolean()
    confirmation: boolean;
}
>>>>>>> feat/booking
