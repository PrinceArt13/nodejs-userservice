import { User } from "../entities/User"

export class UserDTO {
    id!: number;

    firstname!: string;

    lastname!: string;

    birth_date!: Date;

    email!: string;

    role!: string;

    isActive!: boolean;

    static convertUserToDTO(user: User): UserDTO {
        const dto = new UserDTO();
        dto.id = user.id;
        dto.firstname = user.firstname;
        dto.lastname = user.lastname;
        dto.birth_date = user.birth_date;
        dto.email = user.email;
        dto.role = user.role;
        dto.isActive = user.isActive;
        return dto;
    }
}