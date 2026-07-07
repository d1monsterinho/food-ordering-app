export function isFullName(value) {
    return /^[A-Za-z]+(?:\s+[A-Za-z]+)+$/.test(value);
}

export function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isPostalCode(value) {
    return /^\d{6}$/.test(value);
}

export function isNotEmpty(value) {
    return value.trim().length > 0;
}