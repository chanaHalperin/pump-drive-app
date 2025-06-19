import { ITransport } from "./ITransport";

export interface IRes{
    output: any,
    recordset: Array<ITransport>,
    recordsets: Array<Array<ITransport>>,
    rowsAffected: Array<number>,
}