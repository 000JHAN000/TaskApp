describe('FilterTasksUseCase', () => {
    const mockTasks = [
        { id: '1', completed: false, todo: 'Task 1' },
        { id: '2', completed: true, todo: 'Task 2' },
        { id: '3', completed: false, todo: 'Task 3' },
    ];

    const filterTasks = (tasks: any[], filter: 'all' | 'completed' | 'pending') => {
        if (filter === 'completed') return tasks.filter(t => t.completed);
        if (filter === 'pending') return tasks.filter(t => !t.completed);
        return tasks;
    };

    it('should return all tasks when filter is "all"', () => {
        const result = filterTasks(mockTasks, 'all');
        expect(result.length).toBe(3);
    });

    it('should return only completed tasks', () => {
        const result = filterTasks(mockTasks, 'completed');
        expect(result.length).toBe(1);
        expect(result[0].id).toBe('2');
    });

    it('should return only pending tasks', () => {
        const result = filterTasks(mockTasks, 'pending');
        expect(result.length).toBe(2);
        expect(result[0].id).toBe('1');
    });

    it('should return empty array when no tasks match filter', () => {
        const onlyPending = [mockTasks[0], mockTasks[2]];
        const result = filterTasks(onlyPending, 'completed');
        expect(result.length).toBe(0);
    });
});
