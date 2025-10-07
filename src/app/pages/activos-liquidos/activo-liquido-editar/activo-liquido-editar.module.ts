import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ActivoLiquidoEditarPageRoutingModule } from './activo-liquido-editar-routing.module';

import { ActivoLiquidoEditarPage } from './activo-liquido-editar.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ActivoLiquidoEditarPageRoutingModule,
    ReactiveFormsModule,
  ],
  declarations: [ActivoLiquidoEditarPage]
})
export class ActivoLiquidoEditarPageModule {}
