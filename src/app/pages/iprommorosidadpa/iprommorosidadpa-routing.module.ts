import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IprommorosidadpaPage } from './iprommorosidadpa.page';

const routes: Routes = [
  {
    path: '',
    component: IprommorosidadpaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IprommorosidadpaPageRoutingModule {}
