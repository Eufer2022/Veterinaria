import { Test, TestingModule } from '@nestjs/testing';
import { historial_medicoController } from './historial_medico.controller';

describe('historial_MedicoController', () => {
  let controller: historial_medicoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [historial_medicoController],
    }).compile();

    controller = module.get<historial_medicoController>(historial_medicoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
