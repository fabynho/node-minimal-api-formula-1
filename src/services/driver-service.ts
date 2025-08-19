import { Driver } from "../models/driver.model";
import { driverRepository } from "../repositories/driver-repository";



export const getAllDriverService = async () => {
    const drivers = await driverRepository();
    return drivers;
}

export const getDriverByIdService = async (id: number): Promise<Driver[]> => {
    const driver = await driverRepository(id);
    if (!driver) {
        throw new Error(`Driver with id ${id} not found`);
    }
    
    return driver;
}