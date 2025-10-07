/* eslint-disable @typescript-eslint/naming-convention */
export interface ActivoLiquidoModel {
  id?: number;
  caja: number;
  bancoEntidades: number;
  equivalenteEfevtivo: number;
  totalLiquido: number;
  saldoLiquido: number;
  estres: number;
}

export interface InversionesLiquidoModel {
  id?: number;
  negociables: number;
  disponiblesventa: number;
  colecctivasinpermanencia: number;
  totalInversiones: number;
  saldoInversiones: number;
  estres: number;
}

export interface FondossLiquidoModel {
  id?: number;
  cuentascorrientes: number;
  admfiduciarias: number;
  cuentasahorro: number;
  admcombolsa: number;
  admcombolsa2: number;
  depositoat: number;
  ahorroat: number;
  tavaladossif: number;
  cdat: number;
  admfiduciarias2: number;
  admfiduciarias3: number;
  bonosordinarios: number;
  saldoFondo: number;
  totalFondo: number;
  estres: number;
}
