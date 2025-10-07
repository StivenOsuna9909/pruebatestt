import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcvlibranzaPage } from './rcvlibranza.page';

const routes: Routes = [
  {
    path: '',
    component: RcvlibranzaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcvlibranzaPageRoutingModule {}
