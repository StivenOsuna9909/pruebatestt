/* eslint-disable max-len */
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  { path: 'inicio', loadChildren: () => import('./pages/inicio/inicio.module').then(m => m.InicioPageModule) },

  { path: 'activo-liquido', loadChildren: () => import('./pages/activos-liquidos/activo-liquido/activo-liquido.module').then( m => m.ActivoLiquidoPageModule)},
  {path: 'activo-liquido-editar', loadChildren: () => import('./pages/activos-liquidos/activo-liquido-editar/activo-liquido-editar.module').then( m => m.ActivoLiquidoEditarPageModule) },

  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {path: 'irlestres', loadChildren: () => import('./pages/irlestres/irlestres.module').then( m => m.IrlestresPageModule) },
  {path: 'iprommorosidad', loadChildren: () => import('./pages/i-prom-morosidad/iprommorosidad/iprommorosidad.module').then( m => m.IprommorosidadPageModule) },
  {path: 'iprommorosidadpa', loadChildren: () => import('./pages/iprommorosidadpa/iprommorosidadpa.module').then( m => m.IprommorosidadpaPageModule) },
  {path: 'iraportes', loadChildren: () => import('./pages/iraportes/iraportes.module').then( m => m.IraportesPageModule) },
  {path: 'rcaportes', loadChildren: () => import('./pages/rcaportes/rcaportes.module').then( m => m.RcaportesPageModule) },
  {path: 'rcconsumoventanilla', loadChildren: () => import('./pages/rcconsumoventanilla/rcconsumoventanilla.module').then( m => m.RcconsumoventanillaPageModule) },
  {path: 'rcconsumolibranza', loadChildren: () => import('./pages/rcconsumolibranza/rcconsumolibranza.module').then( m => m.RcconsumolibranzaPageModule) },
  {path: 'rccomercialventanilla', loadChildren: () => import('./pages/rccomercialventanilla/rccomercialventanilla.module').then( m => m.RccomercialventanillaPageModule) },
  {path: 'rccomerciallibranza', loadChildren: () => import('./pages/rccomerciallibranza/rccomerciallibranza.module').then( m => m.RccomerciallibranzaPageModule) },
  {path: 'rcvventanilla', loadChildren: () => import('./pages/rcvventanilla/rcvventanilla.module').then( m => m.RcvventanillaPageModule) },
  {path: 'rcvlibranza', loadChildren: () => import('./pages/rcvlibranza/rcvlibranza.module').then( m => m.RcvlibranzaPageModule) },
  {path: 'rcmventani', loadChildren: () => import('./pages/rcmventani/rcmventani.module').then( m => m.RcmventaniPageModule) },
  {path: 'rcmlibranza', loadChildren: () => import('./pages/rcmlibranza/rcmlibranza.module').then( m => m.RcmlibranzaPageModule) },
  {path: 'tabs', loadChildren: () => import('./pages/tabs/tabs.module').then( m => m.TabsPageModule) },
  {path: 'tabs2', loadChildren: () => import('./pages/tabs2/tabs2.module').then( m => m.Tabs2PageModule) },
  {
    path: 'irl',
    loadChildren: () => import('./pages/irl/irl/irl.module').then( m => m.IrlPageModule)
  },
  {
    path: 'irl-edit',
    loadChildren: () => import('./pages/irl/irl-edit/irl-edit.module').then( m => m.IrlEditPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'iprommorosidad-edit',
    loadChildren: () => import('./pages/i-prom-morosidad/iprommorosidad-edit/iprommorosidad-edit.module').then( m => m.IprommorosidadEditPageModule)
  },



];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
