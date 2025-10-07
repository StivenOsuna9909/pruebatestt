import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ActivoLiquidoPage } from './activo-liquido.page';

const routes: Routes = [
  {
    path: '',
    component: ActivoLiquidoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ActivoLiquidoPageRoutingModule {}
