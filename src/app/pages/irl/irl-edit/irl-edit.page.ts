/* eslint-disable no-underscore-dangle */
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { IrlService } from '../irl/irl.service';
import { InteractionService } from '../../../services/interaction/interaction.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-irl-edit',
  templateUrl: './irl-edit.page.html',
  styleUrls: ['./irl-edit.page.scss'],
})
export class IrlEditPage implements OnInit {

  listIrl;

  public formIrl!: FormGroup;

  valor;
  subTotal;
  total;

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
    console.warn(this.formIrl);
    this.formIrl = this._fb.group({
      valor: new FormControl('', Validators.required),
      subTotal: new FormControl('', Validators.required),
      total: new FormControl('', Validators.required),
    });
  }

  async guardarIrl() {
    this._interactionSvc.presentLoading('Guradando información');
    console.log(this.formIrl.value);
    const resp = await this._irlService.agregarIrl(this.formIrl.value);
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
          this.valor = data[0].valor;
          this.subTotal = data[0].subTotal;
          this.total = data[0].total;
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
