import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RcconsumoventanillaPage } from './rcconsumoventanilla.page';

const routes: Routes = [
  {
    path: '',
    component: RcconsumoventanillaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RcconsumoventanillaPageRoutingModule {}
