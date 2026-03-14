import { Entity, Column,PrimaryGeneratedColumn, UpdateDateColumn, CreateDateColumn } from "typeorm";
        

@Entity('products')
export class Product {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({length: 100})
    name!: string;

    @Column('text')
    description!: string;   

    @Column()
    quantity!: number;  

    @Column('decimal', { precision: 10, scale: 2 })
    price!: number;

    @Column({ default: true })
    isActive!: boolean;

    @UpdateDateColumn({ name: 'updated_at' })
    updated_at!: Date;  

    @CreateDateColumn({ name: 'created_at' })
    created_at!: Date;  
}