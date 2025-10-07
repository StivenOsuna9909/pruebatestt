import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcvventanillaPageRoutingModule } from './rcvventanilla-routing.module';

import { RcvventanillaPage } from './rcvventanilla.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcvventanillaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RcvventanillaPage]
})
export class RcvventanillaPageModule {}
