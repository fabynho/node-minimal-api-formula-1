import fs from "fs";
import path from "path";
import { Team } from "../models/team-model";

const teamsPath = path.join(__dirname, "../data/teams.json");

export const teamRepository = async (id?: number): Promise<Team[]> => {
  const data = fs.readFileSync(teamsPath, "utf-8");
  let jsonData = JSON.parse(data);

  if (id) {
    jsonData = jsonData.find((team: Team) => team.id === id);
  }

  return jsonData;
};
