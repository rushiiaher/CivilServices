import fs from 'fs';
import path from 'path';

const dataDir = path.join(process.cwd(), 'data');

export function readData(filename) {
    const filePath = path.join(dataDir, filename);
    try {
        const raw = fs.readFileSync(filePath, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return [];
    }
}

export function writeData(filename, data) {
    const filePath = path.join(dataDir, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function getNextId(items) {
    if (!items || items.length === 0) return 1;
    return Math.max(...items.map((i) => i.id || 0)) + 1;
}
