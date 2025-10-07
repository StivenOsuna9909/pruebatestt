import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RccomercialventanillaPage } from './rccomercialventanilla.page';

const routes: Routes = [
  {
    path: '',
    component: RccomercialventanillaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RccomercialventanillaPageRoutingModule {}
