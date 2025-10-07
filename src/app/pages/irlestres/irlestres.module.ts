import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IrlestresPageRoutingModule } from './irlestres-routing.module';

import { IrlestresPage } from './irlestres.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IrlestresPageRoutingModule,
    ComponentsModule
  ],
  declarations: [IrlestresPage]
})
export class IrlestresPageModule {}
