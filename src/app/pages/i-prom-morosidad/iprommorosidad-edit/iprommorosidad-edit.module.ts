import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IprommorosidadEditPageRoutingModule } from './iprommorosidad-edit-routing.module';

import { IprommorosidadEditPage } from './iprommorosidad-edit.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IprommorosidadEditPageRoutingModule
  ],
  declarations: [IprommorosidadEditPage]
})
export class IprommorosidadEditPageModule {}
