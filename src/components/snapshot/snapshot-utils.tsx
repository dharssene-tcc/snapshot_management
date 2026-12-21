export function formatDateForDisplay(value: string) {
    const [year, month, day] = value.split('-')

    return `${Number(month)}/${Number(day)}/${year}`
}