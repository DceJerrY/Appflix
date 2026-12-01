import { Component, input, output } from '@angular/core';
import { PrimengModule } from '../../PrimeNG/primeng-module';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [PrimengModule, FormsModule],
  selector: 'footer-component',
  styles: ``,
  templateUrl: './footer-component.html',
})
export class FooterComponent {

  inValuePage = input<number>();
  inValueTotalPage = input<number>();
  outValuePage = output<number>();

  getpage(){
    this.outValuePage.emit(1)
  }
}
