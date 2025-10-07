import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IraportesPage } from './iraportes.page';

const routes: Routes = [
  {
    path: '',
    component: IraportesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IraportesPageRoutingModule {}
