/* task-02 */

function onlyCharacter(str) {
    if (typeof str !== "string") {
        return "Invalid";
    }
    let noSpaces = str.replace(/\s+/g, "");
    let upperCase = noSpaces.toUpperCase();
    return upperCase;
}
