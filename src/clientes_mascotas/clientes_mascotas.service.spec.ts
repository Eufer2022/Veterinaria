import { Test, TestingModule } from '@nestjs/testing';
import { ClientesMascotasService } from './clientes_mascotas.service';

describe('ClientesMascotasService', () => {
  let service: ClientesMascotasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ClientesMascotasService],
    }).compile();

    service = module.get<ClientesMascotasService>(ClientesMascotasService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
