import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SocketService {
  private socket?: Socket;

  connect(token: string) {
    this.socket = io('http://localhost:3000', { auth: { token } });
  }

  disconnect() {
    this.socket?.disconnect();
  }

  listen(event: string): Observable<any> {
    return new Observable((observer) => {
      this.socket?.on(event, (data: any) => observer.next(data));
    });
  }

  emit(event: string, payload?: any) {
    this.socket?.emit(event, payload);
  }

  getId(): string | null {
    return this.socket?.id ?? null;
  }
}
