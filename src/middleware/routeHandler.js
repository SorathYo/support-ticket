import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";

const database = new Database();

export function routeHandler(req, res) {
    const route = routes.find((route) => { return route.method === req.method && route.regex.test(req.url)});
    console.log(route);
    if (route) {
        res.statusCode = route.statusCode || 201;
        res.end(route.controller(req, res, database));
    } else {
        res.statusCode = 404;
        res.end("");
    }
}
