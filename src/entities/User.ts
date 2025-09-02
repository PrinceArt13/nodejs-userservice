import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'


export enum UserRole {
    ADMIN = "admin",
    USER = "user"
}

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    firstname!: string;

    @Column()
    lastname!: string;

    @Column()
    patronymic!: string;

    @Column({ type: 'date' })
    birth_date!: Date;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string

    @Column({ type: 'enum', enum: UserRole })
    role!: UserRole;

    @Column({ type: 'boolean', default: true })
    isActive!: boolean
}
