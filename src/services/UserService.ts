import { getRepository } from 'typeorm';
import { User, UserRole } from '../entities/User';
import * as bcrypt from 'bcrypt';
import { HttpMessage } from '../messages/HttpMessage';
import * as jwt from 'jsonwebtoken';
import { UserDTO } from '../DTOs/UserDTO';
import DataSource from "../ormconfig"

export class UserService {
    private userRepository = DataSource.getRepository(User);

    async register(firstname: string, lastname: string, patronymic: string, birth_date: Date,
        email: string, password: string, role: UserRole = UserRole.USER): Promise<HttpMessage> {

        const existing = await this.userRepository.findOne({ where: { email } });
        if (existing) return new HttpMessage('Пользователь с таким email уже существует', 409, false);

        password = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({
            firstname,
            lastname,
            patronymic,
            birth_date,
            email,
            password,
            role,
            isActive: true
        });

        await this.userRepository.save(user);

        return new HttpMessage("Пользователь успешно зарегистрирован", 200);
    }

    async login(email: string, password: string): Promise<HttpMessage> {
        const user = await this.userRepository.findOne({ where: { email } });

        if (!user) throw new HttpMessage('Неверный email', 401, false);
        if (!user.isActive) throw new HttpMessage('Пользователь заблокирован', 403, false);

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new HttpMessage('Неверный пароль', 401, false);

        const payload = {
            id: user.id,
            email: user.email,
            role: user.role,
        };
        const JWT_SECRET = process.env.JWT_SECRET;

        if (!JWT_SECRET) {
            throw new HttpMessage('JWT_SECRET не существует', 500, false);
        }

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
        return new HttpMessage(token, 200);
    }

    async getUserById(id: number, requesterId: number, requesterRole: string): Promise<UserDTO | HttpMessage> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) throw new HttpMessage('Пользователь не найден', 404, false);

        if (requesterRole != 'admin' && user.id != requesterId) {
            throw new HttpMessage('Доступ запрещён', 403, false);
        }

        return UserDTO.convertUserToDTO(user);
    }

    async getAllUsers(requesterRole: string): Promise<UserDTO[] | HttpMessage> {
        if (requesterRole != 'admin') {
            throw new HttpMessage('Доступ запрещён', 403, false);
        }
        const users = await this.userRepository.query("select * from users");
        const usersDTO = users.map(UserDTO.convertUserToDTO);
        return usersDTO;
    }

    async blockUser(id: number, requesterId: number, requesterRole: string): Promise<HttpMessage> {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) throw new HttpMessage('Пользователь не найден', 404, false);

        if (requesterRole != 'admin' && user.id !== requesterId) {
            throw new HttpMessage('Доступ запрещён', 403, false);
        }

        user.isActive = false;
        await this.userRepository.save(user);
        return new HttpMessage(`Пользователь ${user.email} успешно заблокирован`);
    }
}