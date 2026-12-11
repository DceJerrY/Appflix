import { NgModule } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DrawerModule } from 'primeng/drawer';
import { DividerModule } from 'primeng/divider';
import { FieldsetModule } from 'primeng/fieldset';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { ListboxModule } from 'primeng/listbox';
import { MultiSelectModule } from 'primeng/multiselect';
import { PaginatorModule } from 'primeng/paginator';
import { PanelMenuModule } from 'primeng/panelmenu';
import { SelectModule } from 'primeng/select';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { TooltipModule } from 'primeng/tooltip';
@NgModule({
  exports: [
    AvatarModule,
    ButtonModule,
    CardModule,
    DrawerModule,
    DividerModule,
    FieldsetModule,
    FloatLabelModule,
    ListboxModule,
    MultiSelectModule,
    InputGroupModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    TableModule,
    TabsModule,
    TooltipModule,
    PanelMenuModule,
    PaginatorModule,
  ],
})
export class PrimengModule {

}
