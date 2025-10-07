import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IrlPageRoutingModule } from './irl-routing.module';

import { IrlPage } from './irl.page';
import { ComponentsModule } from '../../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    IrlPageRoutingModule,
    ComponentsModule
  ],
  declarations: [IrlPage]
})
export class IrlPageModule {}
