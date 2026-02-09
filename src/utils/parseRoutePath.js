export function parseRoutePath(Path) {
    const routeParameterRegex = /:([a-zA-Z]+)/g;

    const params = Path.replaceAll(routeParameterRegex, "(?<$1>[a-zA-Z0-9-_]+)");

    const pathRegex = new RegExp(`^${params}(?<query>\\?(.*))?$`);
    return pathRegex;
}