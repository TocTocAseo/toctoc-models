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
      default: 0
    })
    discount: number;
  
    @Column(() => Options)
    options: Options;
  
    
  }
  