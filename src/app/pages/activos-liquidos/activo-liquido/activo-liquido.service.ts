/* eslint-disable no-underscore-dangle */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { addDoc, collection, collectionData, Firestore } from '@angular/fire/firestore';

import { ActivoLiquidoModel, FondossLiquidoModel, InversionesLiquidoModel } from './activo-liquido.model';

@Injectable({ providedIn: 'root' })
export class ActivoLiquidoService {

  constructor(
    private _http: HttpClient,
    private _firestore: Firestore

  ) { }

  agregarActivoLiquido(activoLiquido: ActivoLiquidoModel) {
    const actLiqRef = collection(this._firestore, 'activoLiquido');
    return addDoc(actLiqRef, activoLiquido);
  }

  listarActivoLiquido(): Observable<ActivoLiquidoModel[]> {
    const actLiqRef = collection(this._firestore, 'activoLiquido');
    return collectionData(actLiqRef, { idField: 'id' }) as Observable<ActivoLiquidoModel[]>;
  }

  agregarInversionesLiquido(inversionLiquido: InversionesLiquidoModel) {
    const invLiqRef = collection(this._firestore, 'inversionLiquido');
    return addDoc(invLiqRef, inversionLiquido);
  }
  listarInversionesLiquido(): Observable<InversionesLiquidoModel[]> {
    const inverLiqRef = collection(this._firestore, 'inversionLiquido');
    return collectionData(inverLiqRef, { idField: 'id' }) as Observable<InversionesLiquidoModel[]>;
  }

  agregarFondossLiquido(fondoLiquido: FondossLiquidoModel) {
    const fondoLiqRef = collection(this._firestore, 'fondosLiquido');
    return addDoc(fondoLiqRef, fondoLiquido);
  }
  listarFondosLiquido(): Observable<FondossLiquidoModel[]> {
    const fondLiqRef = collection(this._firestore, 'fondosLiquido');
    return collectionData(fondLiqRef,  { idField: 'id' }) as Observable<FondossLiquidoModel[]>;
  }


  listarInfoCard(): Observable<any>{
    return this._http.get('../../../assets/data/infoCard.json');
  }
}
