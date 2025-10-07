/* eslint-disable @angular-eslint/use-lifecycle-interface */
/* eslint-disable max-len */
/* eslint-disable no-underscore-dangle */
import { Component, OnInit } from '@angular/core';
import { ActivoLiquidoService } from './activo-liquido.service';
import { ActivoLiquidoModel, FondossLiquidoModel, InversionesLiquidoModel } from './activo-liquido.model';
import { NavController } from '@ionic/angular';
import { Subject, } from 'rxjs';
import { InteractionService } from '../../../services/interaction/interaction.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-activo-liquido',
  templateUrl: './activo-liquido.page.html',
  styleUrls: ['./activo-liquido.page.scss'],
})
export class ActivoLiquidoPage implements OnInit {

  listadoActivoLiquido;
  listadoInverLiquido;
  listadoFondosLiquido;

  formActivoLiquido: ActivoLiquidoModel = {
    caja: null,
    bancoEntidades: null,
    equivalenteEfevtivo: null,
    totalLiquido: null,
    saldoLiquido: null,
    estres: null,
  };


  formInverLiquido: InversionesLiquidoModel = {
    negociables: null,
    disponiblesventa: null,
    colecctivasinpermanencia: null,
    totalInversiones: null,
    saldoInversiones: null,
    estres: null,
  };

  formFondosLiquido: FondossLiquidoModel = {
    cuentascorrientes: null,
    admfiduciarias: null,
    cuentasahorro: null,
    admcombolsa: null,
    admcombolsa2: null,
    depositoat: null,
    ahorroat: null,
    tavaladossif: null,
    cdat: null,
    admfiduciarias2: null,
    admfiduciarias3: null,
    bonosordinarios: null,
    saldoFondo: null,
    totalFondo: null,
    estres: null,
  };



  private _unsubscribeAll: Subject<any> = new Subject<any>();
  constructor(
    private _navigation: NavController,
    private _interactionSvc: InteractionService,
    private _activoLiquidoSvc: ActivoLiquidoService,
  ) { }

  ngOnInit() {
    this.listarActivoLiquido();

  }

  changedDisponible() {
    this.formActivoLiquido.totalLiquido = this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
    this.formActivoLiquido.saldoLiquido = this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
    this.formActivoLiquido.estres = this.formActivoLiquido.caja + this.formActivoLiquido.bancoEntidades + this.formActivoLiquido.equivalenteEfevtivo || 0;
  }

  async guardarFormActivoLiquido() {
    // TODO crear un loading
    // abrir el loading
    const response = await this._activoLiquidoSvc.agregarActivoLiquido(this.formActivoLiquido);
    // cerrar el loading
    console.log(response);
  }

  listarActivoLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._activoLiquidoSvc.listarActivoLiquido().subscribe({
      next: (data) => {
        if (data.length > 0) {
          console.log(data);
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadOk}`, 2000, 'primary');
          this.listadoActivoLiquido = data;
        } else {
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadError}`, 4000, 'danger');
        }
      },
      error: () => {
        this._interactionSvc.closeLoading();
        this._interactionSvc.presentToast(`${environment.uploadError}`, 4000, 'danger');
      }
    });
  }

  listarInverLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._activoLiquidoSvc.listarInversionesLiquido().subscribe({
      next: (data) => {
        this._interactionSvc.closeLoading();
        this.listadoInverLiquido = data;
      },
      error: () => console.log('error')
    });
  }

  listarFondosLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._activoLiquidoSvc.listarFondosLiquido().subscribe({
      next: (data) => {
        this._interactionSvc.closeLoading();
        this.listadoFondosLiquido = data;
      },
      error: () => console.log('error')
    });
  }

  nexPage(): any {
    return this._navigation.navigateBack('/activo-liquido-editar');
  }

  ngOnDestroy(): void {
    this._unsubscribeAll.next(null);
    this._unsubscribeAll.complete();
  }

}
