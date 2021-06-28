import { Column, Entity, OneToMany, OneToOne, PrimaryColumn } from 'typeorm';
import { AccountType } from '../enums/account-type.enum';
import { Options } from './options.model';

@Entity()
export class UserAdminbo {
  @PrimaryColumn({
    length: 36,
  })
  id: string;

  @Column({
    length: 50,
  })
  fullname: string;
 

  @Column({
    length: 50,
  })
  email: string;

  @Column({
    length: 250,
  })
  password: string;

  @Column({
    length: 20,
  })
  recoveryCode: string;

  @Column({ nullable: true })
  photoUrl: string;
 
 
  @Column({
    length: 20,
  })
  phoneNumber: string;


  @Column({
    length: 20,
    default:'admin'
  })
  role: string;

  @Column(() => Options)
  options: Options;
}
