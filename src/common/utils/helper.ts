import { NotFoundException } from '@nestjs/common';


// Hàm tiện ích để trả về lỗi 404 Not Found
export function abort404(message: string = 'Not found') {
  throw new NotFoundException(message);
}