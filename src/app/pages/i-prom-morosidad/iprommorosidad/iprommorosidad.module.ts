import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IprommorosidadPageRoutingModule } from './iprommorosidad-routing.module';

import { IprommorosidadPage } from './iprommorosidad.page';
import { ComponentsModule } from '../../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IprommorosidadPageRoutingModule,
    ComponentsModule,
    ReactiveFormsModule
  ],
  declarations: [IprommorosidadPage]
})
export class IprommorosidadPageModule {}
