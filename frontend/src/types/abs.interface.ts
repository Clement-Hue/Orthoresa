export interface Absence {
    id: number
    start: string
    end: string
    reason?: string
}

export interface AddAbsData {
    start: Date
    end: Date
    reason?: string
}

export interface UpdateAbsData {
    start: Date
    end: Date
    reason?: string
}
