import { Test, TestingModule } from '@nestjs/testing';
import { StatmentsController } from './statments.controller';
import { StatmentsService } from './statments.service';

describe('StatmentsController', () => {
  let controller: StatmentsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StatmentsController],
      providers: [StatmentsService],
    }).compile();

    controller = module.get<StatmentsController>(StatmentsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
