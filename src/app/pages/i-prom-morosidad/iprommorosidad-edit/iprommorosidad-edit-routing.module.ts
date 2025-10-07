import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { IprommorosidadEditPage } from './iprommorosidad-edit.page';

const routes: Routes = [
  {
    path: '',
    component: IprommorosidadEditPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class IprommorosidadEditPageRoutingModule {}
