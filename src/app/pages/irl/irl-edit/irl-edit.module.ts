import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { IrlEditPageRoutingModule } from './irl-edit-routing.module';

import { IrlEditPage } from './irl-edit.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    IrlEditPageRoutingModule,
    ReactiveFormsModule,
  ],
  declarations: [IrlEditPage]
})
export class IrlEditPageModule {}
