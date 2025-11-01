import { User } from '@/prisma/__generated__'
import { createParamDecorator, ExecutionContext } from '@nestjs/common'

export const Authorized = createParamDecorator(
	async (data: keyof User, ctx: ExecutionContext) => {
		const request = ctx.switchToHttp().getRequest()
		const user = await request.user
		return data ? user[data] : user
	}
)
