import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcmlibranzaPageRoutingModule } from './rcmlibranza-routing.module';

import { RcmlibranzaPage } from './rcmlibranza.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcmlibranzaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RcmlibranzaPage]
})
export class RcmlibranzaPageModule {}
