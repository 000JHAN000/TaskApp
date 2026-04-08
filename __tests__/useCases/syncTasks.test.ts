import { SyncTasksUseCase } from '../../src/domain/useCases/SyncTasksUseCase';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';

describe('SyncTasksUseCase', () => {
    let mockRepository: jest.Mocked<ITaskRepository>;
    let useCase: SyncTasksUseCase;

    beforeEach(() => {
        mockRepository = {
            getAll: jest.fn(),
            getByFilter: jest.fn(),
            updateCompleted: jest.fn(),
            bulkUpsert: jest.fn(),
            count: jest.fn(),
        };
        useCase = new SyncTasksUseCase(mockRepository);
        globalThis.fetch = jest.fn();
    });

    afterEach(() => {
        jest.resetAllMocks();
    });

    it('should fetch from API and persist in local DB on first launch', async () => {
        mockRepository.count.mockResolvedValue(0);
        const mockData = {
            todos: [
                { id: 1, userId: 1, todo: 'Test Task', completed: false }
            ]
        };
        (globalThis.fetch as jest.Mock).mockResolvedValue({
            ok: true,
            json: jest.fn().mockResolvedValue(mockData)
        });

        const result = await useCase.execute(false);

        expect(result.synced).toBe(true);
        expect(result.count).toBe(1);
        expect(globalThis.fetch).toHaveBeenCalledWith('https://dummyjson.com/todos?limit=150');
        expect(mockRepository.bulkUpsert).toHaveBeenCalledTimes(1);
        expect(mockRepository.bulkUpsert).toHaveBeenCalledWith([{
            id: '1',
            userId: 1,
            todo: 'Test Task',
            completed: false,
            createdAt: expect.any(Date),
            updatedAt: expect.any(Date)
        }]);
    });

    it('should not call API if local DB already has data', async () => {
        mockRepository.count.mockResolvedValue(10);
        const result = await useCase.execute(false);

        expect(result.synced).toBe(false);
        expect(result.reason).toBe('already_synced');
        expect(globalThis.fetch).not.toHaveBeenCalled();
        expect(mockRepository.bulkUpsert).not.toHaveBeenCalled();
    });

    it('should handle network errors gracefully', async () => {
        mockRepository.count.mockResolvedValue(0);
        (globalThis.fetch as jest.Mock).mockRejectedValue(new Error('Network Error'));

        await expect(useCase.execute(false)).rejects.toThrow('Network Error');
    });
});
