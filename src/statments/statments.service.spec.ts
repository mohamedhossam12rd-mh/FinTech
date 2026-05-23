import { Test, TestingModule } from '@nestjs/testing';
import { StatmentsService } from './statments.service';

describe('StatmentsService', () => {
  let service: StatmentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [StatmentsService],
    }).compile();

    service = module.get<StatmentsService>(StatmentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
