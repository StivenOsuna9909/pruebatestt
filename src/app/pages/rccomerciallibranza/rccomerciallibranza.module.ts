import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RccomerciallibranzaPageRoutingModule } from './rccomerciallibranza-routing.module';

import { RccomerciallibranzaPage } from './rccomerciallibranza.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RccomerciallibranzaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RccomerciallibranzaPage]
})
export class RccomerciallibranzaPageModule {}
