import { ChangeDetectorRef, Component } from '@angular/core';
import { LoadingService } from 'src/app/core/services/loading/loading.service';

@Component({
  selector: 'loading',
  standalone: true,
  templateUrl: './loading.component.html',
  styleUrls: ['./loading.component.scss']
})
export class LoadingComponent{
  porcent?: number|null;
  constructor(private readonly loadingService: LoadingService, private readonly changeDetectorRef: ChangeDetectorRef ) { }

  ngOnInit() {
    this.loadingService.porcent$.subscribe(_porcent => {
      this.porcent = _porcent;
      this.changeDetectorRef.detectChanges();
    });
  }
}
