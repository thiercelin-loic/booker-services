<<<<<<< HEAD
export class Review {}
=======
import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity('reviews')
export class Review {
    @PrimaryGeneratedColumn('increment')
    id: number;

    @Column('int', { nullable: false })
    listing: number;

    @Column('int', { nullable: false })
    booking: number;

    @Column('int', { nullable: false })
    user: number;

    @Column('tinytext', { nullable: false })
    content: string;

    @Column('int', { nullable: false })
    rating: number;
}
>>>>>>> feat/booking
