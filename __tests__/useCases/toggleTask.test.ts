import { ToggleTaskUseCase } from '../../src/domain/useCases/ToggleTaskUseCase';
import { ITaskRepository } from '../../src/domain/repositories/ITaskRepository';

describe('ToggleTaskUseCase', () => {
    let mockRepository: jest.Mocked<ITaskRepository>;
    let useCase: ToggleTaskUseCase;

    beforeEach(() => {
        mockRepository = {
            getAll: jest.fn(),
            getByFilter: jest.fn(),
            updateCompleted: jest.fn(),
            bulkUpsert: jest.fn(),
            count: jest.fn(),
        };
        useCase = new ToggleTaskUseCase(mockRepository);
    });

    it('should update completed status in local DB', async () => {
        mockRepository.updateCompleted.mockResolvedValue(undefined);
        await useCase.execute('1', true);
        expect(mockRepository.updateCompleted).toHaveBeenCalledWith('1', true);
    });

    it('should work offline without throwing if repo succeeds', async () => {
        mockRepository.updateCompleted.mockResolvedValue(undefined);
        await expect(useCase.execute('1', false)).resolves.not.toThrow();
    });

    it('should revert state if persistence fails (bubble up error)', async () => {
        mockRepository.updateCompleted.mockRejectedValue(new Error('DB Error'));
        await expect(useCase.execute('1', true)).rejects.toThrow('DB Error');
    });
});
