import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IraportesPageRoutingModule } from './iraportes-routing.module';

import { IraportesPage } from './iraportes.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IraportesPageRoutingModule,
    ComponentsModule
  ],
  declarations: [IraportesPage]
})
export class IraportesPageModule {}
