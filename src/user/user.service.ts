import { AuthMethod } from '@/prisma/__generated__'
import { Injectable, NotFoundException } from '@nestjs/common'
import { hash } from 'argon2'
import { PrismaService } from '../prisma/prisma.service'
import { UpdateUserDto } from './dto/update-user.dto'

@Injectable()
export class UserService {
	constructor(private readonly prismaService: PrismaService) {}
	async findById(id: string) {
		const user = await this.prismaService.user.findUnique({
			where: { id },
			include: { accounts: true },
		})
		if (!user) {
			throw new NotFoundException(
				'Пользователь не найден. Пожалуйста, проверьте введенные данные!'
			)
		}
		return user
	}
	async findByEmail(email: string) {
		const user = this.prismaService.user.findUnique({
			where: { email },
			include: { accounts: true },
		})
		return user
	}
	async create(
		email: string,
		password: string,
		displayName: string,
		picture: string,
		method: AuthMethod,
		isVerified: boolean
	) {
		const user = await this.prismaService.user.create({
			data: {
				email,
				password: password ? await hash(password) : '',
				displayName,
				picture,
				method,
				isVerified,
			},
			include: { accounts: true },
		})
		return user
	}

	public async update(userId: string, dto: UpdateUserDto) {
		const user = await this.findById(userId)

		const updatedUser = await this.prismaService.user.update({
			where: {
				id: user.id,
			},
			data: {
				email: dto.email,
				displayName: dto.name,
				isToFactorEnabled: dto.isTwoFactorEnabled,
			},
		})

		return updatedUser
	}
}
