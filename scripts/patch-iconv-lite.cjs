const fs = require("fs");
const path = require("path");

const root = path.resolve("node_modules");
let patched = 0;

function scan(dir) {
    if (!fs.existsSync(dir)) return;

    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (!entry.isDirectory() || entry.isSymbolicLink()) continue;

        const full = path.join(dir, entry.name);

        if (entry.name === "iconv-lite") {
            const file = path.join(full, "package.json");

            if (fs.existsSync(file)) {
                const pkg = JSON.parse(fs.readFileSync(file, "utf8"));

                if (pkg.browser &&
                    typeof pkg.browser === "object" &&
                    !Array.isArray(pkg.browser)) {

                    delete pkg.browser["./lib/extend-node"];
                    delete pkg.browser["./lib/streams"];

                    if (Object.keys(pkg.browser).length === 0) {
                        delete pkg.browser;
                    }

                    fs.writeFileSync(
                        file,
                        JSON.stringify(pkg, null, 2) + "\n"
                    );

                    console.log("Patched iconv-lite:", pkg.version);
                    patched++;
                }
            }
        }

        if (entry.name === "node_modules" ||
            entry.name.startsWith("@") ||
            entry.name === "node_modules") {
            scan(full);
        } else {
            const nested = path.join(full, "node_modules");
            if (fs.existsSync(nested)) scan(nested);
        }
    }
}

scan(root);

if (patched === 0) {
    console.log("No matching iconv-lite browser mapping needed patching.");
}
