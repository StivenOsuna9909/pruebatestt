import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcmlibranzaPage } from './rcmlibranza.page';

const routes: Routes = [
  {
    path: '',
    component: RcmlibranzaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcmlibranzaPageRoutingModule {}
