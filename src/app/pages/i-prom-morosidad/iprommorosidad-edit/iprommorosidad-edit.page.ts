import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { InteractionService } from 'src/app/services/interaction/interaction.service';
import { environment } from 'src/environments/environment';
import { IrlService } from '../../irl/irl/irl.service';

@Component({
  selector: 'app-iprommorosidad-edit',
  templateUrl: './iprommorosidad-edit.page.html',
  styleUrls: ['./iprommorosidad-edit.page.scss'],
})
export class IprommorosidadEditPage implements OnInit {

  fecha_1: Date = new Date();

  listIrl;

  public formIpromm!: FormGroup;

  valor;
  subTotal;
  total;
  saldo_capital: any;
  saldo_Total: any;
  sector: any;

  constructor(
    private _fb: FormBuilder,
    private _interactionSvc: InteractionService,
    private _irlService: IrlService,
  ) { }

  ngOnInit() {
    this.initForm();
    this.listarActivoLiquido();
  }

  initForm(): any {
    console.warn(this.formIpromm);
    this.formIpromm = this._fb.group({
      saldo_capital: new FormControl('', Validators.required),
      saldo_Total: new FormControl('', Validators.required),
      sector: new FormControl('', Validators.required),
    });
  }

  async guardarIrl() {
    this._interactionSvc.presentLoading('Guradando información');
    console.log(this.formIpromm.value);
    const resp = await this._irlService.agregarIrl(this.formIpromm.value);
    this._interactionSvc.closeLoading();
    this._interactionSvc.presentToast(`${environment.uploadOk}`, 2000, 'primary');
    return console.log(resp);
  }

  listarActivoLiquido() {
    this._interactionSvc.presentLoading('Cargando información...');
    this._irlService.listarIrl().subscribe({
      next: (data) => {
        if (data.length > 0) {
          console.log(data);
          this._interactionSvc.closeLoading();
          this._interactionSvc.presentToast(`${environment.uploadOk}`, 2000, 'primary');
          this.listIrl = data;
          this.listIrl = data;
          this.saldo_capital = data[0].saldo_capital;
          this.saldo_Total = data[0].saldo_Total;
          this.sector = data[0].sector;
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

}