function parseId(params) {
    const id = Number(params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return null
    }
    return id;
}
 module.exports = {parseId};