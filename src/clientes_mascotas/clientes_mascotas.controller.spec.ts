import { Test, TestingModule } from '@nestjs/testing';
import { ClientesMascotasController } from './clientes_mascotas.controller';

describe('ClientesMascotasController', () => {
  let controller: ClientesMascotasController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClientesMascotasController],
    }).compile();

    controller = module.get<ClientesMascotasController>(ClientesMascotasController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
