import { Team } from "../models/team-model";
import { teamRepository } from "../repositories/team-repository";



export const teamService = async () => {
    const teams = await teamRepository();
    return teams;
}

export const getByIdTeamService = async (id: number): Promise<Team[]> => {
  const team = await teamRepository(id);
  if (!team) {
    throw new Error(`Team with id ${id} not found`);
  }
  return team;
};