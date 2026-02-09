import fs from "node:fs";

const DATABASE_PATH = new URL("../database.json", import.meta.url);

export class Database {
    #database = {}

    constructor() {
        try {
            const data = fs.readFileSync(DATABASE_PATH, "utf-8");
            this.#database = JSON.parse(data);
        } catch (err) {
            this.#persist();
        }
    }

    #persist() {
        try {
            fs.writeFileSync(DATABASE_PATH, JSON.stringify(this.#database, null, 2));
        } catch (err) {
            console.error("Failed to persist database:", err);
        }
    }

    insert(table, data) {
        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(data);
        } else {
            this.#database[table] = [data];
        }

        this.#persist();
    }

    select(table) {
        return this.#database[table] || [];
    }
}