import { FastifyReply, FastifyRequest } from "fastify";
import { getAllDriverService, getDriverByIdService } from "../services/driver-service";


export const getAllDrivers = async (request: FastifyRequest, response: FastifyReply) => {
    const drivers = await getAllDriverService();

    response.type("application/json").code(200);
    return { drivers };
}

export const getDriverById = async (request: FastifyRequest<{ Params: { id: string } }>, response: FastifyReply) => {
    const id = parseInt(request.params.id);
    const driver = await getDriverByIdService(id);

    if (!driver) {
        response.status(404).send({ error: "Driver not found" });
        return;
    }

    response.type("application/json").code(200);
    return { driver };
}