import { FastifyInstance } from "fastify";
import { getAllDrivers, getDriverById } from "../controllers/driver-controller";

export const driverRoutes = async (server: FastifyInstance) => {
    server.get("/drivers", getAllDrivers);
    server.get("/drivers/:id", getDriverById);
}