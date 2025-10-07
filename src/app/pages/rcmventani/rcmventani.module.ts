import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcmventaniPageRoutingModule } from './rcmventani-routing.module';

import { RcmventaniPage } from './rcmventani.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcmventaniPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RcmventaniPage]
})
export class RcmventaniPageModule {}
