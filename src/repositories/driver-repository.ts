import fs from "fs";
import path from "path";
import { Driver } from "../models/driver.model";

const driversPath = path.join(__dirname, "../data/drivers.json");

export const driverRepository = async (id?: number): Promise<Driver[]> => {
  const data = fs.readFileSync(driversPath, "utf-8");
  let jsonData = JSON.parse(data);

  if (id) {
    jsonData = jsonData.find((driver: Driver) => driver.id === id);
  }

  return jsonData;
}