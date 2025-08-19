import fastify from "fastify";
import cors from "@fastify/cors";
import { teamRoutes } from "./routes/team-route";
import { driverRoutes } from "./routes/driver.route";

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
});

server.register(teamRoutes);
server.register(driverRoutes);


server.listen({ port: 3333}, () => {
    console.log("Server is running on http://localhost:3333");
});