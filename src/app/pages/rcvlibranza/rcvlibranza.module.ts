import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcvlibranzaPageRoutingModule } from './rcvlibranza-routing.module';

import { RcvlibranzaPage } from './rcvlibranza.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcvlibranzaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RcvlibranzaPage]
})
export class RcvlibranzaPageModule {}
