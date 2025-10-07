import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcconsumolibranzaPage } from './rcconsumolibranza.page';

const routes: Routes = [
  {
    path: '',
    component: RcconsumolibranzaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcconsumolibranzaPageRoutingModule {}
