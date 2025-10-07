import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ActivoLiquidoPageRoutingModule } from './activo-liquido-routing.module';

import { ActivoLiquidoPage } from './activo-liquido.page';
import { ComponentsModule } from '../../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ActivoLiquidoPageRoutingModule,
    ComponentsModule,
    ReactiveFormsModule
  ],
  declarations: [ActivoLiquidoPage]
})
export class ActivoLiquidoPageModule {}
