<<<<<<< HEAD
export class CreateReviewDto {}
=======
import { IsInt, IsString, Max, MaxLength, Min } from "class-validator";

export class CreateReviewDto {
    @IsInt()
    id: number;

    @IsInt()
    listing: number;

    @IsInt()
    booking: number;

    @IsInt()
    user: number;
    
    @IsString()
    @MaxLength(500)
    content: string;

    @IsInt()
    @Min(0)
    @Max(10)
    rating: number;
}
>>>>>>> feat/booking
