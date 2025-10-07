import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcvventanillaPage } from './rcvventanilla.page';

const routes: Routes = [
  {
    path: '',
    component: RcvventanillaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcvventanillaPageRoutingModule {}
