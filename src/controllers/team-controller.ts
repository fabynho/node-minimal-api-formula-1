import { FastifyReply, FastifyRequest } from "fastify";
import { getByIdTeamService, teamService } from "../services/team-service";



export const getAllTeams = async (request: FastifyRequest, response: FastifyReply) => {
    const teams = await teamService();

    response.type("application/json").code(200);
    return { teams };
}

export const getTeamById = async (request: FastifyRequest<{ Params: { id: string } }>, response: FastifyReply) => {
    const id = parseInt(request.params.id);
    const team = await getByIdTeamService(id);

    if (!team) {
        response.status(404).send({ error: "Team not found" });
        return;
    }

    response.type("application/json").code(200);
    return { team };
}