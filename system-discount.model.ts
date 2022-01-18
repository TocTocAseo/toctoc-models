import {
    Column,
    Entity,
    PrimaryGeneratedColumn,
  } from 'typeorm';
  import { Options } from './options.model';
  
  @Entity()
  export class SystemDiscount {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column({
      length: 3,
    })
    discount: string;
  
    @Column(() => Options)
    options: Options;
  
    
  }
  