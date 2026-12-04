import { Component, input, output } from '@angular/core';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { FormsModule } from '@angular/forms';
import { Nullable } from 'primeng/ts-helpers';

@Component({
  imports: [PrimengModule, FormsModule],
  selector: 'footer-component',
  styles: ``,
  templateUrl: './footer-component.html',
})
export class FooterComponent {

  inValuePage = input<number>();
  inValueTotalPage = input<number>();
  outValuePage = output<Nullable<number>>();

  getpage(page:unknown){
    this.outValuePage.emit(Number(page));
  }

  getP(page:Nullable<number>){
    this.outValuePage.emit(page);
  }
}
