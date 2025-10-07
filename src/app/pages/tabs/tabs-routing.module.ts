import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path:  '',
    redirectTo: '/tabs/consumoVentanilla',
    pathMatch: 'full',
  },
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'consumoVentanilla',
        loadChildren: () => import ( '../rcconsumoventanilla/rcconsumoventanilla.module').then( m => m.RcconsumoventanillaPageModule ) ,
      },
      {
        path: 'consumoLibranza',
        loadChildren: () => import ( '../rcconsumolibranza/rcconsumolibranza.module').then( m => m.RcconsumolibranzaPageModule ) ,
      },
      {
        path: 'comercialVentanilla',
        loadChildren: () => import ( '../rccomercialventanilla/rccomercialventanilla.module').then( m => m.RccomercialventanillaPageModule ) ,
      },
      {
        path: 'comercialLibranza',
        loadChildren: () => import ( '../rccomerciallibranza/rccomerciallibranza.module').then( m => m.RccomerciallibranzaPageModule ) ,
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
