import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("products")
export class Product {
@PrimaryGeneratedColumn()
id: number;

@Column()
sku: string;

@Column()
name: string;

@Column("decimal", { precision: 10, scale: 2 })
price: number;

@Column({default: true})
isActive: boolean;

@Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
updatedAt: Date;
}