import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcmventaniPage } from './rcmventani.page';

const routes: Routes = [
  {
    path: '',
    component: RcmventaniPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcmventaniPageRoutingModule {}
