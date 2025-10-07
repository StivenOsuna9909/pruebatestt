import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RcconsumolibranzaPageRoutingModule } from './rcconsumolibranza-routing.module';

import { RcconsumolibranzaPage } from './rcconsumolibranza.page';
import { ComponentsModule } from '../../components/components.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RcconsumolibranzaPageRoutingModule,
    ComponentsModule
  ],
  declarations: [RcconsumolibranzaPage]
})
export class RcconsumolibranzaPageModule {}
