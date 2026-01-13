"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseAndValidateCSV = parseAndValidateCSV;
function parseAndValidateCSV(csv) {
    const lines = csv.trim().split('\n');
    const header = lines.shift();
    if (!header) {
        return { valid: [], errors: [{ row: 1, message: 'Empty file', data: '' }] };
    }
    const valid = [];
    const errors = [];
    lines.forEach((line, index) => {
        const rowNumber = index + 2;
        const columns = line.split(',');
        if (columns.length !== 3) {
            errors.push({
                row: rowNumber,
                message: 'Invalid column count',
                data: line
            });
            return;
        }
        const [title, author, year] = columns.map(c => c.trim());
        if (!title) {
            errors.push({ row: rowNumber, message: 'Title is required', data: line });
            return;
        }
        if (!author) {
            errors.push({ row: rowNumber, message: 'Author is required', data: line });
            return;
        }
        const publishedYear = Number(year);
        if (!Number.isInteger(publishedYear) || publishedYear < 1000) {
            errors.push({
                row: rowNumber,
                message: 'Invalid published year',
                data: line
            });
            return;
        }
        valid.push({ title, author, publishedYear });
    });
    return { valid, errors };
}
