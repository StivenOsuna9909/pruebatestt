import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IprommorosidadpaPageRoutingModule } from './iprommorosidadpa-routing.module';

import { IprommorosidadpaPage } from './iprommorosidadpa.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IprommorosidadpaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [IprommorosidadpaPage]
})
export class IprommorosidadpaPageModule {}
