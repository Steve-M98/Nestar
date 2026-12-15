import { Inject, Injectable } from '@nestjs/common';
import { View } from '../../libs/dto/view/view';
import { Model } from 'mongoose';

@Injectable()
export class ViewService {
	constructor(@Inject('View') private readonly viewModel: Model<View>) {}
}
