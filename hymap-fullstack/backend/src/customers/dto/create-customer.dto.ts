import { IsNotEmpty, IsString } from 'class-validator';

export class CreateCustomerDto {
  @IsString()
  @IsNotEmpty({ message: 'Nama pelanggan wajib diisi' })
  name: string;

  @IsString()
  @IsNotEmpty({ message: 'Nomor telepon wajib diisi' })
  phone: string;

  @IsString()
  @IsNotEmpty({ message: 'Alamat wajib diisi' })
  address: string;

  @IsString()
  @IsNotEmpty({ message: 'Daerah kiriman wajib diisi' })
  region: string;
}