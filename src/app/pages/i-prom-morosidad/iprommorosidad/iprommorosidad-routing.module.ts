import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IprommorosidadPage } from './iprommorosidad.page';

const routes: Routes = [
  {
    path: '',
    component: IprommorosidadPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IprommorosidadPageRoutingModule {}
