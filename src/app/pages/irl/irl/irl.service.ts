/* eslint-disable no-underscore-dangle */
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { addDoc, collection, collectionData, Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

import { IrlModel } from './irl.model';

@Injectable({
  providedIn: 'root'
})
export class IrlService {

  constructor(
    private _http: HttpClient,
    private _firestore: Firestore
  ) { }

  agregarIrl(irl: IrlModel) {
    const actLiqRef = collection(this._firestore, 'irl');
    return addDoc(actLiqRef, irl);
  }

  listarIrl(): Observable<IrlModel[]> {
    const actLiqRef = collection(this._firestore, 'irl');
    return collectionData(actLiqRef, { idField: 'id' }) as Observable<IrlModel[]>;
  }

}
