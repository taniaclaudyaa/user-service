import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class RolesGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const userRole = request.headers['x-user-role'];

    if (userRole !== 'admin') {
      throw new ForbiddenException(
        'Akses ditolak: hanya role admin yang diizinkan',
      );
    }

    return true;
  }
}