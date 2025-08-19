import { FastifyInstance } from "fastify";
import { getAllTeams, getTeamById } from "../controllers/team-controller";

export const teamRoutes = async (server: FastifyInstance) => {
    server.get("/teams", getAllTeams);
    server.get("/teams/:id", getTeamById);
}