import { db } from "../config/firebase";
import EmpleadoModel from "../models/empleado.model";

const collection = db.collection('EmpleadoTS')

export default class EmpleadoRepository {
    async create (Empleado: EmpleadoModel): Promise<string>{
        const empleadoCreate = await collection.add({...Empleado})
        return empleadoCreate.id
    }
    async update (id: string, empleado: Partial<EmpleadoModel>): Promise<void>{
        await collection.doc.apply(id).update(empleado)
    }
    async delete (id: string): Promise<void>{
        await collection.doc(id).delete()
    }
    async getAll (): Promise<EmpleadoModel[]>{
        const empleadosDocs = await collection.get()
        return empleadosDocs.docs.map(empleado=>({id:empleado.id,...empleado.data()} as EmpleadoModel))
    }
    async getByUsuario(usuario: string):
    Promise<EmpleadoModel | nul>{
        const empleado = await collection.where("usuario","==",usuario).get()
        if (empleado.empty) {
            return null
        }
        const empleadoFound = empleado.docs[0]
        return{
            id: empleadoFound.id,
            ...empleadoFound.data()
        } as EmpleadoModel
    }
}