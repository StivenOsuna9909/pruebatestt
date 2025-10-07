import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcaportesPageRoutingModule } from './rcaportes-routing.module';

import { RcaportesPage } from './rcaportes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcaportesPageRoutingModule
  ],
  declarations: [RcaportesPage]
})
export class RcaportesPageModule {}
