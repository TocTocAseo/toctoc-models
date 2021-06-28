import { Column,Entity,ManyToOne,PrimaryGeneratedColumn } from 'typeorm';

import {Options} from './options.model';
import {User} from './user.model';

@Entity()
export class UserAddress{
    @PrimaryGeneratedColumn()
    id:number;

    @Column({
        length: 50,
    })
    typeStreet: string;
    
    @Column({
        length: 50,
    })
    locality: string;

    @Column({
        length:50
    })
    neighborhood: string;

    @Column({
        length:50
    })
    typeHouse: string;

    @Column({
        length:30
    })
    street: string;

    @Column({
        length:30
    })
    streetNumber: string;
    
    @Column({
        length:30
    })
    interior: string;

    @Column({
        length:30
    })
    numberInterior: string;

    @Column({
        length:200
    })
    Indication: string;

    @Column({
        length:120
    })
    latitude: string;

    @Column({
        length:120
    })
    longitude: string;    


    @ManyToOne(()=> User, user => user.address,{
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    })
    user: User;

    @Column(() => Options)
    options: Options;
}