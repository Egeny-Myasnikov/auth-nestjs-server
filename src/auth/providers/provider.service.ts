import {
	Inject,
	Injectable,
	NotFoundException,
	OnModuleInit,
} from '@nestjs/common'
import { ProviderOptionsSymbol, type TypeOptions } from './provider.constants'
import { BaseOAuthService } from './services/base-oauth.service'

@Injectable()
export class ProviderService implements OnModuleInit {
	constructor(
		@Inject(ProviderOptionsSymbol) private readonly options: TypeOptions
	) {}
	onModuleInit() {
		for (const provider of this.options.services) {
			provider.baseUrl = this.options.baseUrl
		}
	}
	public findByService(service: string): BaseOAuthService {
		const found = this.options.services.find(s => s.name === service)
		if (!found) {
			throw new NotFoundException(
				`Провайдер "${service}" не найден. Пожалуйста, проверьте правильность введенных данных.`
			)
		}
		return found
	}
}
