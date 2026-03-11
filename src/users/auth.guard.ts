import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.get('authorization');

    if (authHeader === 'mysecrettoken') {
      return true;
    } else {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
