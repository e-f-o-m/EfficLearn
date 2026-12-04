import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private readonly porcentSubject = new BehaviorSubject<number|null>(null);
  porcent$ = this.porcentSubject.asObservable();

  setPorcent(_porcent: number|null): void {
    this.porcentSubject.next(_porcent);
  }
}