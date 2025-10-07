import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcaportesPage } from './rcaportes.page';

const routes: Routes = [
  {
    path: '',
    component: RcaportesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcaportesPageRoutingModule {}
