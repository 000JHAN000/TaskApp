export interface TaskEntity {
    id: string;
    userId: number;
    todo: string;
    completed: boolean;
    createdAt: Date;
    updatedAt: Date;
}

